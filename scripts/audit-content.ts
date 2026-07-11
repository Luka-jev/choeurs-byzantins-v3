import { readdir, readFile } from 'node:fs/promises';
import { extname, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export type ContentIssueSeverity = 'error' | 'warning';

export interface ContentIssue {
  severity: ContentIssueSeverity;
  code: string;
  file: string;
  message: string;
}

export interface ParsedContentDocument {
  hasFrontmatter: boolean;
  fields: Readonly<Record<string, string>>;
  body: string;
}

export interface ContentEntryAnalysis {
  file: string;
  collection: string;
  fields: Readonly<Record<string, string>>;
  issues: ContentIssue[];
}

export interface ContentAuditReport {
  contentDirectory: string;
  scannedFiles: number;
  statuses: {
    draft: number;
    review: number;
    published: number;
    invalid: number;
  };
  errors: number;
  warnings: number;
  issues: ContentIssue[];
}

interface ContentAuditCliOptions {
  contentDirectory: string;
  json: boolean;
  failOnWarnings: boolean;
  showHelp: boolean;
}

const VALID_STATUSES = new Set(['draft', 'review', 'published']);
const VALID_LOCALES = new Set(['fr', 'en', 'el', 'bg', 'ro', 'ar', 'sr', 'ru', 'ka']);
const REQUIRED_COMMON_FIELDS = ['title', 'locale', 'translationKey', 'slug', 'status'] as const;

const EDITORIAL_RISK_PATTERNS: readonly { code: string; pattern: RegExp; message: string }[] = [
  {
    code: 'wikipedia-source',
    pattern: /(?:source\s*:?\s*wikipédia|wikipedia)/iu,
    message:
      'Le contenu mentionne Wikipédia et exige une réécriture ainsi que des sources vérifiées.',
  },
  {
    code: 'unresolved-placeholder',
    pattern: /(?:\bTODO\b|lorem ipsum|à confirmer|en attente|non valid[ée]|brouillon)/iu,
    message: 'Le contenu contient un marqueur éditorial non résolu.',
  },
  {
    code: 'sensitive-personal-data',
    pattern: /(?:état de santé|raison de santé|donnée de santé|mineur(?:e|s)?|enfant(?:s)?)/iu,
    message:
      'Le contenu peut contenir des données personnelles sensibles ou concerner des mineurs.',
  },
];

const HELP_TEXT = `Usage: pnpm content:audit [options]

Options:
  --content <dir>      Racine des collections (défaut: src/content)
  --json               Produire un rapport JSON
  --fail-on-warnings   Retourner un échec en présence d’avertissements
  --help               Afficher cette aide
`;

function toPortablePath(filePath: string): string {
  return filePath.replaceAll('\\', '/');
}

function parseScalar(rawValue: string): string {
  const value = rawValue.trim();
  if (value.startsWith('"') && value.endsWith('"')) {
    try {
      const parsedValue: unknown = JSON.parse(value);
      return typeof parsedValue === 'string' ? parsedValue : value;
    } catch {
      return value.slice(1, -1);
    }
  }

  if (value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replaceAll("''", "'");
  }

  return value;
}

function readBoolean(value: string | undefined): boolean | null {
  if (value === 'true') {
    return true;
  }

  if (value === 'false') {
    return false;
  }

  return null;
}

function createIssue(
  severity: ContentIssueSeverity,
  code: string,
  file: string,
  message: string,
): ContentIssue {
  return { severity, code, file, message };
}

export function parseFrontmatterDocument(source: string): ParsedContentDocument {
  const normalizedSource = source.replaceAll('\r\n', '\n').replaceAll('\r', '\n');
  const match = /^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)([\s\S]*)$/u.exec(normalizedSource);

  if (!match) {
    return { hasFrontmatter: false, fields: {}, body: normalizedSource };
  }

  const frontmatter = match[1] ?? '';
  const body = match[2] ?? '';
  const fields: Record<string, string> = {};

  for (const line of frontmatter.split('\n')) {
    if (/^[ \t]/u.test(line) || line.trim().startsWith('#')) {
      continue;
    }

    const separatorIndex = line.indexOf(':');
    if (separatorIndex <= 0) {
      continue;
    }

    const key = line.slice(0, separatorIndex).trim();
    if (!/^[A-Za-z][A-Za-z0-9_-]*$/u.test(key)) {
      continue;
    }

    fields[key] = parseScalar(line.slice(separatorIndex + 1));
  }

  return { hasFrontmatter: true, fields, body };
}

function analyzeRiskMarkers(
  file: string,
  source: string,
  status: string | undefined,
): ContentIssue[] {
  const issues: ContentIssue[] = [];

  for (const risk of EDITORIAL_RISK_PATTERNS) {
    if (!risk.pattern.test(source)) {
      continue;
    }

    issues.push(
      createIssue(status === 'published' ? 'error' : 'warning', risk.code, file, risk.message),
    );
  }

  return issues;
}

function analyzeCollectionRules(
  file: string,
  collection: string,
  parsed: ParsedContentDocument,
): ContentIssue[] {
  const { fields, body } = parsed;
  const issues: ContentIssue[] = [];
  const status = fields.status;

  if (collection === 'partners') {
    const partnerStatus = fields.partnerStatus;
    if (!partnerStatus || !['confirmed', 'prospective', 'historic'].includes(partnerStatus)) {
      issues.push(
        createIssue(
          'error',
          'invalid-partner-status',
          file,
          'Le statut métier du partenaire est absent ou invalide.',
        ),
      );
    }

    if (status === 'published' && partnerStatus === 'prospective') {
      issues.push(
        createIssue(
          'error',
          'published-prospective-partner',
          file,
          'Un partenaire prospectif ne doit pas être publié comme partenaire actuel.',
        ),
      );
    }
  }

  if (collection === 'choirs') {
    const isComplete = readBoolean(fields.isContentComplete);
    if (isComplete === null) {
      issues.push(
        createIssue(
          'error',
          'missing-completeness-status',
          file,
          'Le champ isContentComplete doit être un booléen explicite.',
        ),
      );
    }

    if (status === 'published' && isComplete !== true) {
      issues.push(
        createIssue(
          'error',
          'published-incomplete-choir',
          file,
          'Une chorale incomplète ne doit pas être publiée.',
        ),
      );
    }

    if (fields.slug === 'chorale-bulgare' && (status !== 'draft' || isComplete !== false)) {
      issues.push(
        createIssue(
          'error',
          'bulgarian-choir-must-remain-draft',
          file,
          'La chorale bulgare doit rester en brouillon incomplet jusqu’à réception du contenu officiel.',
        ),
      );
    }
  }

  if (collection === 'media' && status === 'published') {
    if (fields.rightsStatus !== 'cleared') {
      issues.push(
        createIssue(
          'error',
          'uncleared-media-rights',
          file,
          'Un média publié doit disposer de droits validés.',
        ),
      );
    }

    if (fields.mediaType === 'image' && readBoolean(fields.decorative) !== true && !fields.alt) {
      issues.push(
        createIssue(
          'error',
          'missing-image-alt',
          file,
          'Une image informative publiée doit avoir un texte alternatif.',
        ),
      );
    }
  }

  if (collection === 'reports' && status === 'published' && !fields.file) {
    issues.push(
      createIssue(
        'error',
        'missing-report-file',
        file,
        'Un rapport publié doit référencer son fichier.',
      ),
    );
  }

  if (
    status === 'published' &&
    ['pages', 'choirs', 'publications'].includes(collection) &&
    body.trim().length === 0
  ) {
    issues.push(
      createIssue(
        'warning',
        'empty-published-body',
        file,
        'Le contenu publié ne contient aucun corps éditorial.',
      ),
    );
  }

  return issues;
}

export function analyzeContentEntry(file: string, source: string): ContentEntryAnalysis {
  const portableFile = toPortablePath(file);
  const collection = portableFile.split('/')[0] ?? '';
  const parsed = parseFrontmatterDocument(source);
  const issues: ContentIssue[] = [];

  if (!parsed.hasFrontmatter) {
    issues.push(
      createIssue(
        'error',
        'missing-frontmatter',
        portableFile,
        'Le fichier ne contient pas de frontmatter YAML.',
      ),
    );
    return { file: portableFile, collection, fields: parsed.fields, issues };
  }

  for (const field of REQUIRED_COMMON_FIELDS) {
    if (!parsed.fields[field]) {
      issues.push(
        createIssue(
          'error',
          'missing-required-field',
          portableFile,
          `Le champ obligatoire « ${field} » est absent.`,
        ),
      );
    }
  }

  const status = parsed.fields.status;
  if (!status || !VALID_STATUSES.has(status)) {
    issues.push(
      createIssue(
        'error',
        'invalid-editorial-status',
        portableFile,
        'Le statut éditorial est absent ou invalide.',
      ),
    );
  }

  const locale = parsed.fields.locale;
  if (!locale || !VALID_LOCALES.has(locale)) {
    issues.push(
      createIssue(
        'error',
        'invalid-locale',
        portableFile,
        'La locale est absente ou non configurée.',
      ),
    );
  }

  if (status === 'published' && !parsed.fields.description) {
    issues.push(
      createIssue(
        'error',
        'missing-published-description',
        portableFile,
        'Un contenu publié doit avoir une description éditoriale et SEO.',
      ),
    );
  }

  if (parsed.fields.heroImage && !parsed.fields.heroAlt) {
    issues.push(
      createIssue(
        status === 'published' ? 'error' : 'warning',
        'missing-hero-alt',
        portableFile,
        'Une image de couverture doit avoir un texte alternatif éditorial.',
      ),
    );
  }

  const sourceDocument = parsed.fields.sourceDocument;
  if (sourceDocument && sourceDocument.split('/').at(-1)?.startsWith('~$')) {
    issues.push(
      createIssue(
        'error',
        'temporary-source-document',
        portableFile,
        'Un fichier temporaire Word ne peut pas être utilisé comme source.',
      ),
    );
  }

  issues.push(...analyzeRiskMarkers(portableFile, source, status));
  issues.push(...analyzeCollectionRules(portableFile, collection, parsed));

  return { file: portableFile, collection, fields: parsed.fields, issues };
}

async function findMarkdownFiles(directory: string): Promise<string[]> {
  const files: string[] = [];
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const entryPath = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await findMarkdownFiles(entryPath)));
      continue;
    }

    if (
      entry.isFile() &&
      ['.md', '.mdx'].includes(extname(entry.name).toLocaleLowerCase('en-US'))
    ) {
      files.push(entryPath);
    }
  }

  return files;
}

function addDuplicateIssues(analyses: readonly ContentEntryAnalysis[]): ContentIssue[] {
  const issues: ContentIssue[] = [];
  const translations = new Map<string, string>();
  const slugs = new Map<string, string>();

  for (const analysis of analyses) {
    const locale = analysis.fields.locale;
    const translationKey = analysis.fields.translationKey;
    const slug = analysis.fields.slug;

    if (locale && translationKey) {
      const key = `${locale}:${translationKey}`;
      const existing = translations.get(key);
      if (existing) {
        issues.push(
          createIssue(
            'error',
            'duplicate-translation-key',
            analysis.file,
            `La clé de traduction est déjà utilisée par ${existing}.`,
          ),
        );
      } else {
        translations.set(key, analysis.file);
      }
    }

    if (locale && slug) {
      const key = `${analysis.collection}:${locale}:${slug}`;
      const existing = slugs.get(key);
      if (existing) {
        issues.push(
          createIssue(
            'error',
            'duplicate-slug',
            analysis.file,
            `Le slug est déjà utilisé dans cette collection par ${existing}.`,
          ),
        );
      } else {
        slugs.set(key, analysis.file);
      }
    }
  }

  return issues;
}

export async function auditContentDirectory(contentDirectory: string): Promise<ContentAuditReport> {
  const absoluteContentDirectory = resolve(contentDirectory);
  const files = (await findMarkdownFiles(absoluteContentDirectory)).sort((left, right) =>
    left.localeCompare(right, 'fr'),
  );
  const analyses: ContentEntryAnalysis[] = [];

  for (const filePath of files) {
    const source = await readFile(filePath, 'utf8');
    const relativePath = toPortablePath(relative(absoluteContentDirectory, filePath));
    analyses.push(analyzeContentEntry(relativePath, source));
  }

  const issues = analyses.flatMap((analysis) => analysis.issues);
  issues.push(...addDuplicateIssues(analyses));
  issues.sort((left, right) => {
    const fileComparison = left.file.localeCompare(right.file, 'fr');
    return fileComparison === 0 ? left.code.localeCompare(right.code, 'en') : fileComparison;
  });

  const statuses = { draft: 0, review: 0, published: 0, invalid: 0 };
  for (const analysis of analyses) {
    const status = analysis.fields.status;
    if (status === 'draft' || status === 'review' || status === 'published') {
      statuses[status] += 1;
    } else {
      statuses.invalid += 1;
    }
  }

  return {
    contentDirectory: toPortablePath(relative(process.cwd(), absoluteContentDirectory) || '.'),
    scannedFiles: files.length,
    statuses,
    errors: issues.filter((issue) => issue.severity === 'error').length,
    warnings: issues.filter((issue) => issue.severity === 'warning').length,
    issues,
  };
}

function parseAuditArguments(
  argumentsToParse: readonly string[],
  cwd = process.cwd(),
): ContentAuditCliOptions {
  let contentDirectory = resolve(cwd, 'src/content');
  let json = false;
  let failOnWarnings = false;
  let showHelp = false;

  for (let index = 0; index < argumentsToParse.length; index += 1) {
    const argument = argumentsToParse[index];
    if (!argument) {
      continue;
    }

    switch (argument) {
      case '--content': {
        const value = argumentsToParse[index + 1];
        if (!value || value.startsWith('--')) {
          throw new TypeError('Valeur manquante pour --content.');
        }
        contentDirectory = resolve(cwd, value);
        index += 1;
        break;
      }
      case '--json':
        json = true;
        break;
      case '--fail-on-warnings':
        failOnWarnings = true;
        break;
      case '--help':
      case '-h':
        showHelp = true;
        break;
      default:
        throw new TypeError(`Option inconnue : ${argument}.`);
    }
  }

  return { contentDirectory, json, failOnWarnings, showHelp };
}

function formatHumanReport(report: ContentAuditReport): string {
  const lines = [
    `Audit contenu : ${report.scannedFiles} fichier(s), ${report.errors} erreur(s), ${report.warnings} avertissement(s).`,
  ];

  for (const issue of report.issues) {
    lines.push(`${issue.severity.toUpperCase()} ${issue.file} [${issue.code}] ${issue.message}`);
  }

  return `${lines.join('\n')}\n`;
}

export async function runContentAuditCli(
  argumentsToParse = process.argv.slice(2),
): Promise<number> {
  const options = parseAuditArguments(argumentsToParse);
  if (options.showHelp) {
    process.stdout.write(HELP_TEXT);
    return 0;
  }

  const report = await auditContentDirectory(options.contentDirectory);
  process.stdout.write(
    options.json ? `${JSON.stringify(report, null, 2)}\n` : formatHumanReport(report),
  );

  return report.errors > 0 || (options.failOnWarnings && report.warnings > 0) ? 1 : 0;
}

function isDirectExecution(moduleUrl: string): boolean {
  const entryPoint = process.argv[1];
  return entryPoint ? pathToFileURL(resolve(entryPoint)).href === moduleUrl : false;
}

if (isDirectExecution(import.meta.url)) {
  runContentAuditCli()
    .then((exitCode) => {
      process.exitCode = exitCode;
    })
    .catch((error: unknown) => {
      process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
      process.exitCode = 1;
    });
}
