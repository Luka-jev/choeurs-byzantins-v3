import { constants } from 'node:fs';
import { access, mkdir, readdir, writeFile } from 'node:fs/promises';
import { basename, dirname, extname, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import mammoth from 'mammoth';

type ImportOutcome = 'ignored' | 'unsupported' | 'blocked' | 'planned' | 'written' | 'failed';

interface MammothImage {
  contentType: string;
  readAsBuffer: () => Promise<Buffer>;
}

interface MammothMessage {
  type: 'warning' | 'error';
  message: string;
}

interface MammothMarkdownApi {
  convertToMarkdown: (
    input: { path: string },
    options: { convertImage: unknown; ignoreEmptyParagraphs: boolean },
  ) => Promise<{ value: string; messages: MammothMessage[] }>;
  images: {
    imgElement: (converter: (image: MammothImage) => Promise<{ src: string }>) => unknown;
  };
}

interface PageImportTarget {
  kind: 'page';
  destination: string;
  title: string;
  translationKey: string;
  slug: string;
  section: 'nous-connaitre' | 'activites-liturgiques' | 'evenements';
}

interface ChoirImportTarget {
  kind: 'choir';
  destination: string;
  title: string;
  translationKey: string;
  slug: string;
  tradition: 'bulgarian' | 'greek' | 'antiochian' | 'romanian' | 'serbian';
}

export type ImportTarget = PageImportTarget | ChoirImportTarget;

interface DocumentDefinition {
  sourceNames: readonly string[];
  target: ImportTarget;
}

interface ExtractedImage {
  contentType: string;
  fileName: string;
  markdownSource: string;
  buffer: Buffer;
}

interface ConvertedDocument {
  markdown: string;
  images: ExtractedImage[];
  messages: MammothMessage[];
}

export interface ImportRecord {
  source: string;
  outcome: ImportOutcome;
  destination?: string;
  messages: string[];
  extractedImages: number;
}

export interface ImportReport {
  mode: 'dry-run' | 'write';
  inputDirectory: string;
  outputDirectory: string;
  startedAt: string;
  completedAt: string;
  records: ImportRecord[];
  summary: Record<ImportOutcome, number>;
}

export interface ImportCliOptions {
  inputDirectory: string;
  outputDirectory: string;
  dryRun: boolean;
  force: boolean;
  reportFile: string | null;
  showHelp: boolean;
}

const mammothMarkdown = mammoth as unknown as MammothMarkdownApi;

const DOCUMENT_DEFINITIONS: readonly DocumentDefinition[] = [
  {
    sourceNames: ['1 Notre Histoire.docx', '01-notre-histoire.docx'],
    target: {
      kind: 'page',
      destination: 'pages/fr/nous-connaitre/notre-histoire.md',
      title: 'Notre histoire',
      translationKey: 'page-notre-histoire',
      slug: 'notre-histoire',
      section: 'nous-connaitre',
    },
  },
  {
    sourceNames: ['2. Discours fondateur.docx', '02-discours-fondateur.docx'],
    target: {
      kind: 'page',
      destination: 'pages/fr/nous-connaitre/discours-fondateur.md',
      title: 'Discours fondateur',
      translationKey: 'page-discours-fondateur',
      slug: 'discours-fondateur',
      section: 'nous-connaitre',
    },
  },
  {
    sourceNames: ['3. Présentation.docx', '03-vision-missions.docx'],
    target: {
      kind: 'page',
      destination: 'pages/fr/nous-connaitre/vision-missions.md',
      title: 'Vision et missions',
      translationKey: 'page-vision-missions',
      slug: 'vision-missions',
      section: 'nous-connaitre',
    },
  },
  {
    sourceNames: ['4. Organisation de l.docx', '04-organisation.docx'],
    target: {
      kind: 'page',
      destination: 'pages/fr/nous-connaitre/organisation.md',
      title: 'Organisation de l’association',
      translationKey: 'page-organisation',
      slug: 'organisation',
      section: 'nous-connaitre',
    },
  },
  {
    sourceNames: ['5. Le chant Byzantin Jerome CLER.docx', '05-le-chant-byzantin.docx'],
    target: {
      kind: 'page',
      destination: 'pages/fr/nous-connaitre/le-chant-byzantin.md',
      title: 'Le chant byzantin',
      translationKey: 'page-le-chant-byzantin',
      slug: 'le-chant-byzantin',
      section: 'nous-connaitre',
    },
  },
  {
    sourceNames: ['0. Saint Patron Saint Jean Koukouzèle.docx', '00-saint-jean-koukouzele.docx'],
    target: {
      kind: 'page',
      destination: 'pages/fr/activites-liturgiques/saint-jean-koukouzele.md',
      title: 'Saint Jean Koukouzèle',
      translationKey: 'page-saint-jean-koukouzele',
      slug: 'saint-jean-koukouzele',
      section: 'activites-liturgiques',
    },
  },
  {
    sourceNames: ['1. Chorale Bulgare.docx', '01-chorale-bulgare.docx'],
    target: {
      kind: 'choir',
      destination: 'choirs/fr/chorale-bulgare.md',
      title: 'Chorale bulgare',
      translationKey: 'choir-bulgarian',
      slug: 'chorale-bulgare',
      tradition: 'bulgarian',
    },
  },
  {
    sourceNames: ['2. Chorale Grecque.docx', '02-chorale-grecque.docx'],
    target: {
      kind: 'choir',
      destination: 'choirs/fr/chorale-grecque.md',
      title: 'Chorale grecque',
      translationKey: 'choir-greek',
      slug: 'chorale-grecque',
      tradition: 'greek',
    },
  },
  {
    sourceNames: ['3. Chorale Antiochienne.docx', '03-chorale-antiochienne.docx'],
    target: {
      kind: 'choir',
      destination: 'choirs/fr/chorale-antiochienne.md',
      title: 'Chorale antiochienne',
      translationKey: 'choir-antiochian',
      slug: 'chorale-antiochienne',
      tradition: 'antiochian',
    },
  },
  {
    sourceNames: ['4. Chorale Roumaine.docx', '04-chorale-roumaine.docx'],
    target: {
      kind: 'choir',
      destination: 'choirs/fr/chorale-roumaine.md',
      title: 'Chorale roumaine',
      translationKey: 'choir-romanian',
      slug: 'chorale-roumaine',
      tradition: 'romanian',
    },
  },
  {
    sourceNames: ['5. Chorale Serbe.docx', '05-chorale-serbe.docx'],
    target: {
      kind: 'choir',
      destination: 'choirs/fr/chorale-serbe.md',
      title: 'Chorale serbe',
      translationKey: 'choir-serbian',
      slug: 'chorale-serbe',
      tradition: 'serbian',
    },
  },
  {
    sourceNames: ['Les concerts de l.docx', 'les-concerts-de-l-association.docx'],
    target: {
      kind: 'page',
      destination: 'pages/fr/evenements/les-concerts-de-l-association.md',
      title: 'Les concerts de l’association',
      translationKey: 'page-les-concerts-de-l-association',
      slug: 'les-concerts-de-l-association',
      section: 'evenements',
    },
  },
];

const IMAGE_EXTENSIONS: Readonly<Record<string, string>> = {
  'image/gif': 'gif',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/svg+xml': 'svg',
  'image/tiff': 'tiff',
  'image/webp': 'webp',
  'image/x-emf': 'emf',
  'image/x-wmf': 'wmf',
};

const IMPORT_NOTE =
  'Import automatique non relu. Vérifier les faits, citations, droits et données personnelles avant toute publication.';

const HELP_TEXT = `Usage: pnpm content:import [options]

L’import fonctionne en dry-run par défaut et ne publie jamais de contenu.

Options:
  --input <dir>    Dossier des DOCX (défaut: content-source/docx)
  --output <dir>   Racine des collections (défaut: src/content)
  --dry-run        Prévisualiser sans écrire (comportement par défaut)
  --write          Autoriser l’écriture de brouillons
  --force          Autoriser le remplacement, uniquement avec --write
  --report <file>  Écrire aussi le rapport JSON (sans écrasement sauf --force)
  --help            Afficher cette aide
`;

function canonicalFileName(fileName: string): string {
  return fileName.normalize('NFC').trim().toLocaleLowerCase('fr-FR');
}

function toPortablePath(filePath: string): string {
  return filePath.replaceAll('\\', '/');
}

function toProjectRelativePath(filePath: string): string {
  const projectRelative = relative(process.cwd(), filePath);
  return toPortablePath(projectRelative || '.');
}

function yamlString(value: string): string {
  return JSON.stringify(value.normalize('NFC'));
}

function isErrnoException(error: unknown): error is NodeJS.ErrnoException {
  return error instanceof Error && 'code' in error;
}

async function pathExists(filePath: string): Promise<boolean> {
  try {
    await access(filePath, constants.F_OK);
    return true;
  } catch (error: unknown) {
    if (isErrnoException(error) && error.code === 'ENOENT') {
      return false;
    }

    throw error;
  }
}

function getImageExtension(contentType: string): string {
  return IMAGE_EXTENSIONS[contentType.toLocaleLowerCase('en-US')] ?? 'bin';
}

function createFrontmatter(target: ImportTarget, sourceDocument: string): string {
  const lines = [
    '---',
    `title: ${yamlString(target.title)}`,
    'locale: fr',
    `translationKey: ${target.translationKey}`,
    `slug: ${target.slug}`,
    `section: ${target.kind === 'page' ? target.section : 'activites-liturgiques'}`,
    'status: draft',
    `sourceDocument: ${yamlString(sourceDocument)}`,
    'editorialNotes:',
    `  - ${yamlString(IMPORT_NOTE)}`,
  ];

  if (target.kind === 'choir') {
    lines.push(
      `tradition: ${target.tradition}`,
      `fullName: ${yamlString(target.title)}`,
      'leaderIds: []',
      'languages: []',
      'facts: []',
      'gallery: []',
      'audio: []',
      'video: []',
      'isContentComplete: false',
    );
  }

  lines.push('---');
  return lines.join('\n');
}

export function isTemporaryWordFile(fileName: string): boolean {
  return basename(fileName).startsWith('~$');
}

export function resolveImportTarget(fileName: string): ImportTarget | null {
  const canonicalName = canonicalFileName(basename(fileName));

  for (const definition of DOCUMENT_DEFINITIONS) {
    if (definition.sourceNames.some((name) => canonicalFileName(name) === canonicalName)) {
      return definition.target;
    }
  }

  return null;
}

export function normalizeImportedMarkdown(markdown: string): string {
  const normalizedLines = markdown
    .normalize('NFC')
    .replaceAll('\r\n', '\n')
    .replaceAll('\r', '\n')
    .replace(/[\u00ad\u200b-\u200d\ufeff\ufffc]/gu, '')
    .replace(/[\u00a0\u202f]/gu, ' ')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/u, ''));

  return `${normalizedLines
    .join('\n')
    .trim()
    .replace(/\n{3,}/gu, '\n\n')}\n`;
}

export function parseImportArguments(
  argumentsToParse: readonly string[],
  cwd = process.cwd(),
): ImportCliOptions {
  let inputDirectory = resolve(cwd, 'content-source/docx');
  let outputDirectory = resolve(cwd, 'src/content');
  let force = false;
  let reportFile: string | null = null;
  let showHelp = false;
  let requestedWrite = false;
  let requestedDryRun = false;

  for (let index = 0; index < argumentsToParse.length; index += 1) {
    const argument = argumentsToParse[index];
    if (!argument) {
      continue;
    }

    const nextValue = (): string => {
      const value = argumentsToParse[index + 1];
      if (!value || value.startsWith('--')) {
        throw new TypeError(`Valeur manquante pour ${argument}.`);
      }

      index += 1;
      return value;
    };

    switch (argument) {
      case '--input':
        inputDirectory = resolve(cwd, nextValue());
        break;
      case '--output':
        outputDirectory = resolve(cwd, nextValue());
        break;
      case '--report':
        reportFile = resolve(cwd, nextValue());
        break;
      case '--dry-run':
        requestedDryRun = true;
        break;
      case '--write':
        requestedWrite = true;
        break;
      case '--force':
        force = true;
        break;
      case '--help':
      case '-h':
        showHelp = true;
        break;
      default:
        throw new TypeError(`Option inconnue : ${argument}.`);
    }
  }

  if (requestedDryRun && requestedWrite) {
    throw new TypeError('Les options --dry-run et --write sont incompatibles.');
  }

  const dryRun = !requestedWrite;
  if (force && dryRun && !showHelp) {
    throw new TypeError('L’option --force exige --write.');
  }

  return {
    inputDirectory,
    outputDirectory,
    dryRun,
    force,
    reportFile,
    showHelp,
  };
}

async function convertDocument(
  sourcePath: string,
  target: ImportTarget,
): Promise<ConvertedDocument> {
  const images: ExtractedImage[] = [];
  const documentStem = basename(target.destination, extname(target.destination));
  const assetDirectoryName = `${documentStem}.assets`;
  let imageIndex = 0;

  const convertImage = mammothMarkdown.images.imgElement(async (image) => {
    imageIndex += 1;
    const extension = getImageExtension(image.contentType);
    const fileName = `image-${String(imageIndex).padStart(3, '0')}.${extension}`;
    const markdownSource = `./${assetDirectoryName}/${fileName}`;
    const buffer = await image.readAsBuffer();

    images.push({
      contentType: image.contentType,
      fileName,
      markdownSource,
      buffer,
    });

    return { src: markdownSource };
  });

  const result = await mammothMarkdown.convertToMarkdown(
    { path: sourcePath },
    { convertImage, ignoreEmptyParagraphs: false },
  );

  return {
    markdown: normalizeImportedMarkdown(result.value),
    images,
    messages: result.messages,
  };
}

function createSummary(records: readonly ImportRecord[]): Record<ImportOutcome, number> {
  const summary: Record<ImportOutcome, number> = {
    ignored: 0,
    unsupported: 0,
    blocked: 0,
    planned: 0,
    written: 0,
    failed: 0,
  };

  for (const record of records) {
    summary[record.outcome] += 1;
  }

  return summary;
}

async function writeConvertedDocument(
  convertedDocument: ConvertedDocument,
  target: ImportTarget,
  sourceDocument: string,
  outputDirectory: string,
  force: boolean,
): Promise<void> {
  const destinationPath = resolve(outputDirectory, target.destination);
  const destinationDirectory = dirname(destinationPath);
  const documentStem = basename(target.destination, extname(target.destination));
  const assetDirectory = resolve(destinationDirectory, `${documentStem}.assets`);
  const writeFlag = force ? 'w' : 'wx';

  await mkdir(destinationDirectory, { recursive: true });

  if (convertedDocument.images.length > 0) {
    await mkdir(assetDirectory, { recursive: true });
    for (const image of convertedDocument.images) {
      await writeFile(resolve(assetDirectory, image.fileName), image.buffer, { flag: writeFlag });
    }
  }

  const fileContents = `${createFrontmatter(target, sourceDocument)}\n\n${convertedDocument.markdown}`;
  await writeFile(destinationPath, fileContents, { encoding: 'utf8', flag: writeFlag });
}

export async function importDocxDrafts(options: ImportCliOptions): Promise<ImportReport> {
  const startedAt = new Date().toISOString();
  const records: ImportRecord[] = [];
  const directoryEntries = await readdir(options.inputDirectory, { withFileTypes: true });
  const sortedEntries = directoryEntries
    .filter((entry) => entry.isFile() && extname(entry.name).toLocaleLowerCase('en-US') === '.docx')
    .toSorted((left, right) => left.name.localeCompare(right.name, 'fr'));

  for (const entry of sortedEntries) {
    const sourcePath = resolve(options.inputDirectory, entry.name);
    const sourceDocument = toProjectRelativePath(sourcePath);

    if (isTemporaryWordFile(entry.name)) {
      records.push({
        source: sourceDocument,
        outcome: 'ignored',
        messages: ['Fichier temporaire Word ignoré.'],
        extractedImages: 0,
      });
      continue;
    }

    const target = resolveImportTarget(entry.name);
    if (!target) {
      records.push({
        source: sourceDocument,
        outcome: 'unsupported',
        messages: ['Document sans destination éditoriale explicite ; aucune écriture effectuée.'],
        extractedImages: 0,
      });
      continue;
    }

    const destinationPath = resolve(options.outputDirectory, target.destination);
    const destination = toProjectRelativePath(destinationPath);

    try {
      if (!options.force && (await pathExists(destinationPath))) {
        records.push({
          source: sourceDocument,
          destination,
          outcome: 'blocked',
          messages: ['La destination existe déjà ; utiliser --write --force pour la remplacer.'],
          extractedImages: 0,
        });
        continue;
      }

      const convertedDocument = await convertDocument(sourcePath, target);
      const documentStem = basename(target.destination, extname(target.destination));
      const assetDirectory = resolve(dirname(destinationPath), `${documentStem}.assets`);
      const existingImage = options.force
        ? null
        : await findExistingImage(assetDirectory, convertedDocument.images);

      if (existingImage) {
        records.push({
          source: sourceDocument,
          destination,
          outcome: 'blocked',
          messages: [`Le média ${existingImage} existe déjà ; aucune écriture effectuée.`],
          extractedImages: convertedDocument.images.length,
        });
        continue;
      }

      const conversionMessages = convertedDocument.messages.map(
        (message) => `${message.type}: ${message.message}`,
      );

      if (options.dryRun) {
        records.push({
          source: sourceDocument,
          destination,
          outcome: 'planned',
          messages: conversionMessages,
          extractedImages: convertedDocument.images.length,
        });
        continue;
      }

      await writeConvertedDocument(
        convertedDocument,
        target,
        sourceDocument,
        options.outputDirectory,
        options.force,
      );
      records.push({
        source: sourceDocument,
        destination,
        outcome: 'written',
        messages: conversionMessages,
        extractedImages: convertedDocument.images.length,
      });
    } catch (error: unknown) {
      records.push({
        source: sourceDocument,
        destination,
        outcome: 'failed',
        messages: [error instanceof Error ? error.message : String(error)],
        extractedImages: 0,
      });
    }
  }

  return {
    mode: options.dryRun ? 'dry-run' : 'write',
    inputDirectory: toProjectRelativePath(options.inputDirectory),
    outputDirectory: toProjectRelativePath(options.outputDirectory),
    startedAt,
    completedAt: new Date().toISOString(),
    records,
    summary: createSummary(records),
  };
}

async function findExistingImage(
  assetDirectory: string,
  images: readonly ExtractedImage[],
): Promise<string | null> {
  for (const image of images) {
    const imagePath = resolve(assetDirectory, image.fileName);
    if (await pathExists(imagePath)) {
      return toProjectRelativePath(imagePath);
    }
  }

  return null;
}

async function writeReport(
  reportFile: string,
  report: ImportReport,
  force: boolean,
): Promise<void> {
  await mkdir(dirname(reportFile), { recursive: true });
  await writeFile(reportFile, `${JSON.stringify(report, null, 2)}\n`, {
    encoding: 'utf8',
    flag: force ? 'w' : 'wx',
  });
}

export async function runImportCli(argumentsToParse = process.argv.slice(2)): Promise<number> {
  const options = parseImportArguments(argumentsToParse);
  if (options.showHelp) {
    process.stdout.write(HELP_TEXT);
    return 0;
  }

  const report = await importDocxDrafts(options);
  if (options.reportFile) {
    await writeReport(options.reportFile, report, options.force);
  }

  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  return report.summary.failed > 0 ? 1 : 0;
}

function isDirectExecution(moduleUrl: string): boolean {
  const entryPoint = process.argv[1];
  return entryPoint ? pathToFileURL(resolve(entryPoint)).href === moduleUrl : false;
}

if (isDirectExecution(import.meta.url)) {
  runImportCli()
    .then((exitCode) => {
      process.exitCode = exitCode;
    })
    .catch((error: unknown) => {
      process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
      process.exitCode = 1;
    });
}
