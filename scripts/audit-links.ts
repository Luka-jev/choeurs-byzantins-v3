import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, isAbsolute, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export interface LinkOccurrence {
  href: string;
  line: number;
}

export interface LinkIssue {
  code: 'empty-href' | 'invalid-href' | 'unsafe-scheme' | 'missing-target' | 'missing-fragment';
  sourceFile: string;
  line: number;
  href: string;
  message: string;
}

export interface LinkAuditReport {
  distDirectory: string;
  htmlFiles: number;
  checkedInternalLinks: number;
  ignoredLinks: number;
  errors: number;
  issues: LinkIssue[];
}

interface LinkAuditCliOptions {
  distDirectory: string;
  json: boolean;
  showHelp: boolean;
}

const INTERNAL_ORIGIN = 'https://internal.invalid';

const HELP_TEXT = `Usage: pnpm links:audit [options]

Options:
  --dist <dir>   Dossier du build statique (défaut: dist)
  --json         Produire un rapport JSON
  --help         Afficher cette aide
`;

function toPortablePath(filePath: string): string {
  return filePath.replaceAll('\\', '/');
}

function decodeHtmlEntities(value: string): string {
  const namedEntities: Readonly<Record<string, string>> = {
    amp: '&',
    apos: "'",
    gt: '>',
    lt: '<',
    quot: '"',
  };

  return value
    .replace(/&([A-Za-z]+);/gu, (entity, name: string) => namedEntities[name] ?? entity)
    .replace(/&#(x[0-9A-Fa-f]+|[0-9]+);/gu, (entity, code: string) => {
      const numericCode = code.startsWith('x')
        ? Number.parseInt(code.slice(1), 16)
        : Number.parseInt(code, 10);

      if (!Number.isSafeInteger(numericCode) || numericCode < 0 || numericCode > 0x10ffff) {
        return entity;
      }

      return String.fromCodePoint(numericCode);
    });
}

function getLineNumber(source: string, offset: number): number {
  let line = 1;
  for (let index = 0; index < offset; index += 1) {
    if (source[index] === '\n') {
      line += 1;
    }
  }
  return line;
}

export function extractHrefValues(html: string): LinkOccurrence[] {
  const occurrences: LinkOccurrence[] = [];
  const expression = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/giu;
  let match = expression.exec(html);

  while (match) {
    const rawValue = match[1] ?? match[2] ?? match[3];
    if (rawValue !== undefined) {
      occurrences.push({
        href: decodeHtmlEntities(rawValue),
        line: getLineNumber(html, match.index),
      });
    }
    match = expression.exec(html);
  }

  return occurrences;
}

function extractAttributeValues(fragment: string, attributeName: 'id' | 'name'): string[] {
  const escapedAttribute = attributeName === 'id' ? 'id' : 'name';
  const expression = new RegExp(
    `\\b${escapedAttribute}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'=<>\`]+))`,
    'giu',
  );
  const values: string[] = [];
  let match = expression.exec(fragment);

  while (match) {
    const value = match[1] ?? match[2] ?? match[3];
    if (value !== undefined) {
      values.push(decodeHtmlEntities(value));
    }
    match = expression.exec(fragment);
  }

  return values;
}

export function extractFragmentTargets(html: string): ReadonlySet<string> {
  const targets = new Set(extractAttributeValues(html, 'id'));
  const anchorExpression = /<a\b[^>]*>/giu;
  let anchorMatch = anchorExpression.exec(html);

  while (anchorMatch) {
    for (const name of extractAttributeValues(anchorMatch[0], 'name')) {
      targets.add(name);
    }
    anchorMatch = anchorExpression.exec(html);
  }

  return targets;
}

export function routeForHtmlFile(relativeHtmlPath: string): string {
  const portablePath = toPortablePath(relativeHtmlPath).replace(/^\.\//u, '');
  if (portablePath === 'index.html') {
    return '/';
  }

  if (portablePath.endsWith('/index.html')) {
    return `/${portablePath.slice(0, -'index.html'.length)}`;
  }

  return `/${portablePath}`;
}

function decodeUrlComponent(value: string): string | null {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

export function getOutputCandidates(distDirectory: string, pathname: string): string[] {
  const decodedPathname = decodeUrlComponent(pathname);
  if (!decodedPathname || decodedPathname.includes('\0') || decodedPathname.includes('\\')) {
    return [];
  }

  const relativePath = decodedPathname.replace(/^\/+/, '');
  const baseCandidate = resolve(distDirectory, relativePath || '.');
  const pathFromRoot = relative(distDirectory, baseCandidate);
  if (pathFromRoot.startsWith('..') || isAbsolute(pathFromRoot)) {
    return [];
  }

  if (decodedPathname.endsWith('/') || decodedPathname === '/') {
    return [resolve(baseCandidate, 'index.html')];
  }

  if (extname(relativePath)) {
    return [baseCandidate];
  }

  return [baseCandidate, `${baseCandidate}.html`, resolve(baseCandidate, 'index.html')];
}

async function findFiles(directory: string, extension: string): Promise<string[]> {
  const files: string[] = [];
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const entryPath = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await findFiles(entryPath, extension)));
      continue;
    }

    if (entry.isFile() && extname(entry.name).toLocaleLowerCase('en-US') === extension) {
      files.push(entryPath);
    }
  }

  return files;
}

async function findExistingTarget(candidates: readonly string[]): Promise<string | null> {
  for (const candidate of candidates) {
    try {
      const candidateStats = await stat(candidate);
      if (candidateStats.isFile()) {
        return candidate;
      }
    } catch (error: unknown) {
      if (error instanceof Error && 'code' in error && error.code === 'ENOENT') {
        continue;
      }
      throw error;
    }
  }

  return null;
}

function isIgnoredHref(href: string): boolean {
  if (href.startsWith('//')) {
    return true;
  }

  return /^(?:https?:|mailto:|tel:)/iu.test(href);
}

function hasExplicitScheme(href: string): boolean {
  return /^[A-Za-z][A-Za-z0-9+.-]*:/u.test(href);
}

function createLinkIssue(
  code: LinkIssue['code'],
  sourceFile: string,
  occurrence: LinkOccurrence,
  message: string,
): LinkIssue {
  return {
    code,
    sourceFile,
    line: occurrence.line,
    href: occurrence.href,
    message,
  };
}

export async function auditLinksInDirectory(distDirectory: string): Promise<LinkAuditReport> {
  const absoluteDistDirectory = resolve(distDirectory);
  const htmlFiles = (await findFiles(absoluteDistDirectory, '.html')).sort((left, right) =>
    left.localeCompare(right, 'fr'),
  );
  const htmlByFile = new Map<string, string>();
  const targetsByFile = new Map<string, ReadonlySet<string>>();

  for (const htmlFile of htmlFiles) {
    const html = await readFile(htmlFile, 'utf8');
    htmlByFile.set(htmlFile, html);
    targetsByFile.set(htmlFile, extractFragmentTargets(html));
  }

  const issues: LinkIssue[] = [];
  let checkedInternalLinks = 0;
  let ignoredLinks = 0;

  for (const htmlFile of htmlFiles) {
    const html = htmlByFile.get(htmlFile);
    if (html === undefined) {
      continue;
    }

    const relativeHtmlFile = toPortablePath(relative(absoluteDistDirectory, htmlFile));
    const sourceRoute = routeForHtmlFile(relativeHtmlFile);

    for (const occurrence of extractHrefValues(html)) {
      const href = occurrence.href.trim();
      if (!href) {
        issues.push(
          createLinkIssue(
            'empty-href',
            relativeHtmlFile,
            occurrence,
            'Le lien possède un href vide.',
          ),
        );
        continue;
      }

      if (isIgnoredHref(href)) {
        ignoredLinks += 1;
        continue;
      }

      if (hasExplicitScheme(href)) {
        issues.push(
          createLinkIssue(
            'unsafe-scheme',
            relativeHtmlFile,
            occurrence,
            'Le lien utilise un protocole non autorisé pour une navigation interne.',
          ),
        );
        continue;
      }

      checkedInternalLinks += 1;
      let parsedUrl: URL;
      try {
        parsedUrl = new URL(href, `${INTERNAL_ORIGIN}${sourceRoute}`);
      } catch {
        issues.push(
          createLinkIssue(
            'invalid-href',
            relativeHtmlFile,
            occurrence,
            'Le lien interne est invalide.',
          ),
        );
        continue;
      }

      const candidates = getOutputCandidates(absoluteDistDirectory, parsedUrl.pathname);
      if (candidates.length === 0) {
        issues.push(
          createLinkIssue(
            'invalid-href',
            relativeHtmlFile,
            occurrence,
            'Le chemin interne est invalide ou sort du dossier de build.',
          ),
        );
        continue;
      }

      const targetFile = await findExistingTarget(candidates);
      if (!targetFile) {
        issues.push(
          createLinkIssue(
            'missing-target',
            relativeHtmlFile,
            occurrence,
            `Aucune cible générée ne correspond à ${parsedUrl.pathname}.`,
          ),
        );
        continue;
      }

      if (!parsedUrl.hash || parsedUrl.hash === '#') {
        continue;
      }

      const fragment = decodeUrlComponent(parsedUrl.hash.slice(1));
      if (!fragment) {
        issues.push(
          createLinkIssue(
            'invalid-href',
            relativeHtmlFile,
            occurrence,
            'Le fragment du lien ne peut pas être décodé.',
          ),
        );
        continue;
      }

      if (extname(targetFile).toLocaleLowerCase('en-US') !== '.html') {
        continue;
      }

      const targetIds = targetsByFile.get(targetFile);
      if (!targetIds?.has(fragment)) {
        issues.push(
          createLinkIssue(
            'missing-fragment',
            relativeHtmlFile,
            occurrence,
            `L’ancre #${fragment} est absente de la page cible.`,
          ),
        );
      }
    }
  }

  issues.sort((left, right) => {
    const fileComparison = left.sourceFile.localeCompare(right.sourceFile, 'fr');
    return fileComparison === 0 ? left.line - right.line : fileComparison;
  });

  return {
    distDirectory: toPortablePath(relative(process.cwd(), absoluteDistDirectory) || '.'),
    htmlFiles: htmlFiles.length,
    checkedInternalLinks,
    ignoredLinks,
    errors: issues.length,
    issues,
  };
}

function parseLinkAuditArguments(
  argumentsToParse: readonly string[],
  cwd = process.cwd(),
): LinkAuditCliOptions {
  let distDirectory = resolve(cwd, 'dist');
  let json = false;
  let showHelp = false;

  for (let index = 0; index < argumentsToParse.length; index += 1) {
    const argument = argumentsToParse[index];
    if (!argument) {
      continue;
    }

    switch (argument) {
      case '--dist': {
        const value = argumentsToParse[index + 1];
        if (!value || value.startsWith('--')) {
          throw new TypeError('Valeur manquante pour --dist.');
        }
        distDirectory = resolve(cwd, value);
        index += 1;
        break;
      }
      case '--json':
        json = true;
        break;
      case '--help':
      case '-h':
        showHelp = true;
        break;
      default:
        throw new TypeError(`Option inconnue : ${argument}.`);
    }
  }

  return { distDirectory, json, showHelp };
}

function formatHumanReport(report: LinkAuditReport): string {
  const lines = [
    `Audit liens : ${report.htmlFiles} page(s), ${report.checkedInternalLinks} lien(s) interne(s), ${report.errors} erreur(s).`,
  ];

  for (const issue of report.issues) {
    lines.push(
      `ERROR ${issue.sourceFile}:${issue.line} [${issue.code}] ${issue.href} — ${issue.message}`,
    );
  }

  return `${lines.join('\n')}\n`;
}

export async function runLinkAuditCli(argumentsToParse = process.argv.slice(2)): Promise<number> {
  const options = parseLinkAuditArguments(argumentsToParse);
  if (options.showHelp) {
    process.stdout.write(HELP_TEXT);
    return 0;
  }

  const report = await auditLinksInDirectory(options.distDirectory);
  process.stdout.write(
    options.json ? `${JSON.stringify(report, null, 2)}\n` : formatHumanReport(report),
  );
  return report.errors > 0 ? 1 : 0;
}

function isDirectExecution(moduleUrl: string): boolean {
  const entryPoint = process.argv[1];
  return entryPoint ? pathToFileURL(resolve(entryPoint)).href === moduleUrl : false;
}

if (isDirectExecution(import.meta.url)) {
  runLinkAuditCli()
    .then((exitCode) => {
      process.exitCode = exitCode;
    })
    .catch((error: unknown) => {
      process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
      process.exitCode = 1;
    });
}
