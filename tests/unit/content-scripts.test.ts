import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

import { afterEach, describe, expect, it } from 'vitest';

import { analyzeContentEntry, parseFrontmatterDocument } from '../../scripts/audit-content';
import {
  auditLinksInDirectory,
  extractFragmentTargets,
  extractHrefValues,
  getOutputCandidates,
  routeForHtmlFile,
} from '../../scripts/audit-links';
import {
  isTemporaryWordFile,
  normalizeImportedMarkdown,
  parseImportArguments,
  resolveImportTarget,
} from '../../scripts/import-docx';

const temporaryDirectories: string[] = [];

afterEach(async () => {
  await Promise.all(
    temporaryDirectories
      .splice(0)
      .map((directory) => rm(directory, { force: true, recursive: true })),
  );
});

describe('DOCX import safety', () => {
  it('ignores Word lock files and resolves only mapped editorial sources', () => {
    expect(isTemporaryWordFile('~$ Présentation.docx')).toBe(true);
    expect(resolveImportTarget('2. Chorale Grecque.docx')).toMatchObject({
      kind: 'choir',
      slug: 'chorale-grecque',
      tradition: 'greek',
    });
    expect(resolveImportTarget('document-inconnu.docx')).toBeNull();
  });

  it('normalizes layout artifacts without changing names or quotations', () => {
    const source = '« Teodor Simonović »\u00a0\r\n\r\n\r\nJérôme Cler\u00ad';

    expect(normalizeImportedMarkdown(source)).toBe('« Teodor Simonović »\n\nJérôme Cler\n');
  });

  it('defaults to dry-run and requires explicit write access before force', () => {
    const options = parseImportArguments([], '/workspace');

    expect(options).toMatchObject({
      dryRun: true,
      force: false,
      inputDirectory: resolve('/workspace/content-source/docx'),
      outputDirectory: resolve('/workspace/src/content'),
    });
    expect(() => parseImportArguments(['--force'], '/workspace')).toThrow(/exige --write/u);
    expect(parseImportArguments(['--write', '--force'], '/workspace')).toMatchObject({
      dryRun: false,
      force: true,
    });
  });
});

describe('content audit', () => {
  it('parses top-level frontmatter while leaving editorial body intact', () => {
    const parsed = parseFrontmatterDocument(`---
title: "Saint Jean Koukouzèle"
status: draft
editorialNotes:
  - À vérifier
---

« Citation intacte »
`);

    expect(parsed.hasFrontmatter).toBe(true);
    expect(parsed.fields).toMatchObject({
      title: 'Saint Jean Koukouzèle',
      status: 'draft',
    });
    expect(parsed.body).toContain('« Citation intacte »');
  });

  it('blocks publication of prospective partners and incomplete choirs', () => {
    const partner = analyzeContentEntry(
      'partners/fr/inalco.md',
      `---
title: INALCO
locale: fr
translationKey: partner-inalco
slug: inalco
status: published
partnerStatus: prospective
---
`,
    );
    const choir = analyzeContentEntry(
      'choirs/fr/chorale-bulgare.md',
      `---
title: Chorale bulgare
locale: fr
translationKey: choir-bulgarian
slug: chorale-bulgare
status: published
isContentComplete: false
---
`,
    );

    expect(partner.issues.map(({ code }) => code)).toContain('published-prospective-partner');
    expect(choir.issues.map(({ code }) => code)).toEqual(
      expect.arrayContaining(['published-incomplete-choir', 'bulgarian-choir-must-remain-draft']),
    );
  });

  it('escalates source and placeholder risks on published content', () => {
    const analysis = analyzeContentEntry(
      'pages/fr/saint-jean.md',
      `---
title: Saint Jean
description: Notice
locale: fr
translationKey: saint-jean
slug: saint-jean
status: published
---

Source Wikipédia : fait à confirmer.
`,
    );

    expect(analysis.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ code: 'wikipedia-source', severity: 'error' }),
        expect.objectContaining({ code: 'unresolved-placeholder', severity: 'error' }),
      ]),
    );
  });
});

describe('static link audit', () => {
  it('extracts links and valid fragment targets', () => {
    const html = `<main id="contenu"><a href="#contenu">Aller</a><a name="ancien"></a></main>`;

    expect(extractHrefValues(html)).toEqual([{ href: '#contenu', line: 1 }]);
    expect([...extractFragmentTargets(html)]).toEqual(['contenu', 'ancien']);
    expect(routeForHtmlFile('academie/index.html')).toBe('/academie/');
  });

  it('accepts generated pages, assets, fragments and ignored external links', async () => {
    const distDirectory = await mkdtemp(join(tmpdir(), 'choeurs-links-'));
    temporaryDirectories.push(distDirectory);
    await mkdir(join(distDirectory, 'academie'), { recursive: true });
    await mkdir(join(distDirectory, 'downloads'), { recursive: true });
    await writeFile(
      join(distDirectory, 'index.html'),
      `<main id="contenu">
        <a href="#contenu">Contenu</a>
        <a href="/academie/#programme">Académie</a>
        <a href="/downloads/dossier.pdf">Dossier</a>
        <a href="https://example.org/">Externe</a>
        <a href="mailto:contact@example.org">Courriel</a>
        <a href="tel:+33100000000">Téléphone</a>
      </main>`,
      'utf8',
    );
    await writeFile(
      join(distDirectory, 'academie/index.html'),
      '<main id="programme"></main>',
      'utf8',
    );
    await writeFile(join(distDirectory, 'downloads/dossier.pdf'), 'fixture', 'utf8');

    const report = await auditLinksInDirectory(distDirectory);

    expect(report.errors).toBe(0);
    expect(report.checkedInternalLinks).toBe(3);
    expect(report.ignoredLinks).toBe(3);
    expect(getOutputCandidates(distDirectory, '/academie/')).toEqual([
      join(distDirectory, 'academie/index.html'),
    ]);
  });

  it('reports missing pages and missing fragments', async () => {
    const distDirectory = await mkdtemp(join(tmpdir(), 'choeurs-links-'));
    temporaryDirectories.push(distDirectory);
    await mkdir(join(distDirectory, 'academie'), { recursive: true });
    await writeFile(
      join(distDirectory, 'index.html'),
      '<a href="/absente/">Absente</a><a href="/academie/#absente">Ancre</a>',
      'utf8',
    );
    await writeFile(
      join(distDirectory, 'academie/index.html'),
      '<main id="programme"></main>',
      'utf8',
    );

    const report = await auditLinksInDirectory(distDirectory);

    expect(report.issues.map(({ code }) => code)).toEqual(['missing-target', 'missing-fragment']);
  });
});
