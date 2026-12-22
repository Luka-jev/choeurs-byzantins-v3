export const DEFAULT_TO_EMAIL = 'unemailnormal23@gmail.com';

export interface ValidatedRegistrationData {
  readonly nom: string;
  readonly prenom: string;
  readonly sexe: string;
  readonly dateNaissance: string;
  readonly adresse: string;
  readonly telephone: string;
  readonly email: string;
  readonly paroisse: string;
  readonly conditionsAcceptees: string;
  readonly tarif: string;
  readonly requiresProof: boolean;
}

export interface EmailAttachmentInput {
  readonly filename: string;
  readonly contentType: string;
  readonly base64: string;
  readonly size: number;
}

export interface GeneratedRegistrationEmail {
  readonly to: string;
  readonly replyTo: string;
  readonly subject: string;
  readonly text: string;
  readonly html: string;
  readonly attachments: readonly {
    readonly filename: string;
    readonly contentType: string;
    readonly size: number;
  }[];
  readonly fileName: string;
  readonly eml: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function stripHeaderBreaks(value: string): string {
  return value.replaceAll('\r', ' ').replaceAll('\n', ' ').trim();
}

function encodeMimeWord(value: string): string {
  return `=?UTF-8?B?${Buffer.from(stripHeaderBreaks(value), 'utf8').toString('base64')}?=`;
}

function wrapBase64(base64: string): string {
  const lines: string[] = [];
  for (let index = 0; index < base64.length; index += 76) {
    lines.push(base64.slice(index, index + 76));
  }
  return lines.join('\r\n');
}

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]+/g, '_').slice(0, 120) || 'fichier';
}

export function buildRegistrationEmail(
  data: ValidatedRegistrationData,
  attachments: readonly EmailAttachmentInput[],
  toEmail: string = DEFAULT_TO_EMAIL,
): GeneratedRegistrationEmail {
  const to = stripHeaderBreaks(toEmail || DEFAULT_TO_EMAIL);
  const replyTo = stripHeaderBreaks(data.email);
  const subject = `Inscription — ${data.prenom} ${data.nom} (${data.tarif})`;

  const rows: readonly [string, string][] = [
    ['NOM', data.nom],
    ['Prénom', data.prenom],
    ['Sexe', data.sexe],
    ['Date de naissance', data.dateNaissance],
    ['Adresse', data.adresse],
    ['Téléphone', data.telephone],
    ['Adresse e-mail', data.email],
    ['Paroisse', data.paroisse],
    ['Conditions d’inscription', data.conditionsAcceptees],
    ['Tarif', data.tarif],
    [
      'Pièces jointes',
      attachments.length === 0 ? 'Aucune' : attachments.map((item) => item.filename).join(', '),
    ],
  ];

  const text = [
    'Nouvelle inscription — Initiation au chant byzantin',
    '====================================================',
    '',
    ...rows.map(([label, value]) => `${label} : ${value}`),
    '',
    '— Formulaire natif des Chœurs Byzantins',
  ].join('\n');

  const htmlRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <th style="padding:10px 14px;text-align:left;background:#f7f3ea;border:1px solid #e3d7c5;color:#0b2131;font-weight:600;width:38%;">${escapeHtml(label)}</th>
          <td style="padding:10px 14px;border:1px solid #e3d7c5;color:#171715;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join('');

  const html = `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin:0;padding:24px;background:#f7f3ea;font-family:'Source Sans 3',Arial,sans-serif;color:#171715;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e3d7c5;">
      <div style="padding:20px 24px;background:#0b2131;border-bottom:3px solid #bd9340;color:#ffffff;">
        <h1 style="margin:0;font-size:20px;font-weight:600;">Nouvelle inscription — Initiation au chant byzantin</h1>
      </div>
      <div style="padding:24px;">
        <p style="margin:0 0 16px;font-size:14px;color:#55514a;">
          Un nouveau dossier a été complété depuis le site des Chœurs Byzantins.
        </p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${htmlRows}
        </table>
      </div>
    </div>
  </body>
</html>`;

  const mixedBoundary = 'choeurs-byzantins-mixed';
  const altBoundary = 'choeurs-byzantins-alt';
  const textBase64 = wrapBase64(Buffer.from(text, 'utf8').toString('base64'));
  const htmlBase64 = wrapBase64(Buffer.from(html, 'utf8').toString('base64'));

  const emlLines: string[] = [
    `To: ${to}`,
    `Reply-To: ${replyTo}`,
    `Subject: ${encodeMimeWord(subject)}`,
    `Date: ${new Date().toUTCString()}`,
    'MIME-Version: 1.0',
    'X-Unsent: 1',
    `Content-Type: multipart/mixed; boundary="${mixedBoundary}"`,
    '',
    `--${mixedBoundary}`,
    `Content-Type: multipart/alternative; boundary="${altBoundary}"`,
    '',
    `--${altBoundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    textBase64,
    '',
    `--${altBoundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    htmlBase64,
    '',
    `--${altBoundary}--`,
  ];

  for (const attachment of attachments) {
    const safeName = sanitizeFileName(attachment.filename);
    const mimeType = stripHeaderBreaks(attachment.contentType || 'application/octet-stream');
    emlLines.push(
      '',
      `--${mixedBoundary}`,
      `Content-Type: ${mimeType}; name="${safeName}"`,
      'Content-Transfer-Encoding: base64',
      `Content-Disposition: attachment; filename="${safeName}"`,
      '',
      wrapBase64(attachment.base64),
    );
  }

  emlLines.push('', `--${mixedBoundary}--`, '');

  const fileName = `inscription-${sanitizeFileName(`${data.nom}-${data.prenom}`)}.eml`;

  return {
    to,
    replyTo,
    subject,
    text,
    html,
    attachments: attachments.map(({ filename, contentType, size }) => ({
      filename,
      contentType,
      size,
    })),
    fileName,
    eml: emlLines.join('\r\n'),
  };
}
