import {
  buildRegistrationEmail,
  DEFAULT_TO_EMAIL,
  type EmailAttachmentInput,
  type GeneratedRegistrationEmail,
  type ValidatedRegistrationData,
} from './email-template.ts';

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
      return Response.json(
        {
          success: false,
          message: 'Format de requête invalide.',
        } satisfies RegistrationResponsePayload,
        { status: 400 },
      );
    }

    const validation = validateRegistration(formData);
    if (!validation.ok) {
      return Response.json(
        { success: false, message: validation.error } satisfies RegistrationResponsePayload,
        { status: validation.status },
      );
    }

    if (validation.isBot || !validation.data) {
      return Response.json(
        { success: true, message: 'Le formulaire a bien été envoyé.' } satisfies RegistrationResponsePayload,
        { status: 200 },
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
      return Response.json(
        { success: false, message: delivery.error } satisfies RegistrationResponsePayload,
        { status: 502 },
      );
    }

    return Response.json(
      {
        success: true,
        message: 'Le formulaire a bien été envoyé.',
      } satisfies RegistrationResponsePayload,
      { status: 200 },
    );
  } catch (error) {
    console.error('[api/inscription] unhandled error:', error);
    return Response.json(
      {
        success: false,
        message: 'Erreur interne lors du traitement de l’inscription.',
      } satisfies RegistrationResponsePayload,
      { status: 500 },
    );
  }
}
