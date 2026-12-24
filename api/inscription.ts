export const DEFAULT_TO_EMAIL = 'unemailnormal23@gmail.com';

const ALLOWED_ORIGINS = new Set([
  'https://choeursbyzantins.fr',
  'https://www.choeursbyzantins.fr',
  'https://choeurs-byzantins-v3.vercel.app',
]);

function getCorsHeaders(request?: Request): Record<string, string> {
  const origin = request?.headers.get('origin')?.trim() ?? '';
  const allowOrigin = ALLOWED_ORIGINS.has(origin)
    ? origin
    : 'https://choeursbyzantins.fr';

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    Vary: 'Origin',
  };
}

function jsonWithCors(
  payload: RegistrationResponsePayload,
  status: number,
  request?: Request,
): Response {
  return Response.json(payload, {
    status,
    headers: getCorsHeaders(request),
  });
}

export async function OPTIONS(request: Request): Promise<Response> {
  return new Response(null, {
    status: 204,
    headers: getCorsHeaders(request),
  });
}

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

const MAX_FILES = 5;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set(['.pdf', '.jpg', '.jpeg', '.png', '.webp', '.doc', '.docx']);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_FROM_EMAIL = 'Chœurs Byzantins <onboarding@resend.dev>';

export interface ValidatedRegistrationResult {
  readonly ok: true;
  readonly isBot: boolean;
  readonly data?: ValidatedRegistrationData;
  readonly files: readonly File[];
}

export interface InvalidRegistrationResult {
  readonly ok: false;
  readonly status: number;
  readonly error: string;
}

export type RegistrationValidation = ValidatedRegistrationResult | InvalidRegistrationResult;

export interface RegistrationResponsePayload {
  readonly success: boolean;
  readonly message: string;
  readonly email?: GeneratedRegistrationEmail;
}

function readText(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === 'string' ? value.trim() : '';
}

function hasAllowedExtension(fileName: string): boolean {
  const dotIndex = fileName.lastIndexOf('.');
  if (dotIndex === -1) {
    return false;
  }

  return ALLOWED_EXTENSIONS.has(fileName.slice(dotIndex).toLowerCase());
}

export function validateRegistration(formData: FormData): RegistrationValidation {
  if (readText(formData, '_honey').length > 0) {
    return { ok: true, isBot: true, files: [] };
  }

  const nom = readText(formData, 'NOM');
  const prenom = readText(formData, 'Prénom');
  const sexe = readText(formData, 'Sexe');
  const dateNaissance = readText(formData, 'Date de naissance');
  const adresse = readText(formData, 'Adresse');
  const telephone = readText(formData, 'Téléphone');
  const email = readText(formData, 'email');
  const paroisse = readText(formData, 'Paroisse');
  const conditionsAcceptees = readText(formData, "Conditions d'inscription");
  const tarif = readText(formData, 'Tarif');

  if (!nom || !prenom || !dateNaissance || !adresse || !telephone || !paroisse) {
    return {
      ok: false,
      status: 400,
      error: 'Merci de compléter tous les champs obligatoires.',
    };
  }

  if (sexe !== 'Masculin' && sexe !== 'Féminin') {
    return {
      ok: false,
      status: 400,
      error: 'Veuillez sélectionner une option valide pour le champ Sexe.',
    };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return {
      ok: false,
      status: 400,
      error: 'Veuillez saisir une adresse e-mail valide.',
    };
  }

  if (conditionsAcceptees.length === 0) {
    return {
      ok: false,
      status: 400,
      error: 'Veuillez confirmer avoir pris connaissance des conditions d’inscription.',
    };
  }

  if (!tarif) {
    return {
      ok: false,
      status: 400,
      error: 'Veuillez choisir votre tarif d’inscription.',
    };
  }

  const requiresProof =
    tarif.toLowerCase().includes('preuve requise') ||
    tarif.toLowerCase().includes('étudiant') ||
    tarif.toLowerCase().includes('etudiant');

  const rawFiles = formData.getAll('attachment');
  const files: File[] = [];

  for (const entry of rawFiles) {
    if (entry instanceof File && entry.size > 0 && entry.name.trim().length > 0) {
      files.push(entry);
    }
  }

  if (requiresProof && files.length === 0) {
    return {
      ok: false,
      status: 400,
      error: 'Un justificatif est obligatoire pour le tarif réduit.',
    };
  }

  if (files.length > MAX_FILES) {
    return {
      ok: false,
      status: 400,
      error: `Vous ne pouvez importer que ${MAX_FILES} fichiers au maximum.`,
    };
  }

  for (const file of files) {
    if (file.size > MAX_FILE_BYTES) {
      return {
        ok: false,
        status: 400,
        error: `« ${file.name} » dépasse la limite de 10 Mo par fichier.`,
      };
    }

    if (!hasAllowedExtension(file.name)) {
      return {
        ok: false,
        status: 400,
        error: `Format de fichier non autorisé pour « ${file.name} ». Formats acceptés : PDF, JPG, PNG, WEBP, DOC, DOCX.`,
      };
    }
  }

  return {
    ok: true,
    isBot: false,
    data: {
      nom,
      prenom,
      sexe,
      dateNaissance,
      adresse,
      telephone,
      email,
      paroisse,
      conditionsAcceptees,
      tarif,
      requiresProof,
    },
    files,
  };
}

async function sendViaResend(
  email: GeneratedRegistrationEmail,
  attachments: readonly EmailAttachmentInput[],
): Promise<{ readonly ok: true } | { readonly ok: false; readonly error: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return {
      ok: false,
      error: 'Configuration mail manquante (RESEND_API_KEY).',
    };
  }

  const from = process.env.REGISTRATION_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;

  const payload: {
    from: string;
    to: string[];
    reply_to: string;
    subject: string;
    text: string;
    html: string;
    attachments?: { filename: string; content: string }[];
  } = {
    from,
    to: [email.to],
    reply_to: email.replyTo,
    subject: email.subject,
    text: email.text,
    html: email.html,
  };

  if (attachments.length > 0) {
    payload.attachments = attachments.map((item) => ({
      filename: item.filename,
      content: item.base64,
    }));
  }

  const response = await fetch(RESEND_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const details = await response.text().catch(() => '');
    return {
      ok: false,
      error: details
        ? `Échec de l’envoi de l’e-mail (${response.status}) : ${details}`
        : `Échec de l’envoi de l’e-mail (${response.status}).`,
    };
  }

  return { ok: true };
}

export async function POST(request: Request): Promise<Response> {
  try {
    let formData: FormData;

    try {
      formData = await request.formData();
    } catch {
      return jsonWithCors(
        {
          success: false,
          message: 'Format de requête invalide.',
        },
        400,
        request,
      );
    }

    const validation = validateRegistration(formData);
    if (!validation.ok) {
      return jsonWithCors(
        { success: false, message: validation.error },
        validation.status,
        request,
      );
    }

    if (validation.isBot || !validation.data) {
      return jsonWithCors(
        { success: true, message: 'Le formulaire a bien été envoyé.' },
        200,
        request,
      );
    }

    const attachments: EmailAttachmentInput[] = await Promise.all(
      validation.files.map(async (file) => ({
        filename: file.name,
        contentType: file.type || 'application/octet-stream',
        base64: Buffer.from(await file.arrayBuffer()).toString('base64'),
        size: file.size,
      })),
    );

    const toEmail = process.env.REGISTRATION_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;
    const email = buildRegistrationEmail(validation.data, attachments, toEmail);

    const delivery = await sendViaResend(email, attachments);
    if (!delivery.ok) {
      return jsonWithCors({ success: false, message: delivery.error }, 502, request);
    }

    return jsonWithCors(
      {
        success: true,
        message: 'Le formulaire a bien été envoyé.',
      },
      200,
      request,
    );
  } catch (error) {
    console.error('[api/inscription] unhandled error:', error);
    return jsonWithCors(
      {
        success: false,
        message: 'Erreur interne lors du traitement de l’inscription.',
      },
      500,
      request,
    );
  }
}
