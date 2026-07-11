import { parseOptionalHttpsUrl } from '../lib/urls';

export type ExternalServiceKey = 'donation' | 'contact' | 'newsletter';

export type ExternalService =
  | {
      readonly available: false;
      readonly url: null;
    }
  | {
      readonly available: true;
      readonly url: string;
    };

export interface ExternalServicesEnvironment {
  readonly PUBLIC_DONATION_URL?: string | undefined;
  readonly CONTACT_FORM_ENDPOINT?: string | undefined;
  readonly NEWSLETTER_ENDPOINT?: string | undefined;
}

export type ExternalServices = Readonly<Record<ExternalServiceKey, ExternalService>>;

function resolveExternalService(value: string | undefined, variableName: string): ExternalService {
  const url = parseOptionalHttpsUrl(value, variableName);
  return url === null ? { available: false, url: null } : { available: true, url: url.href };
}

export function createExternalServices(environment: ExternalServicesEnvironment): ExternalServices {
  return {
    donation: resolveExternalService(environment.PUBLIC_DONATION_URL, 'PUBLIC_DONATION_URL'),
    contact: resolveExternalService(environment.CONTACT_FORM_ENDPOINT, 'CONTACT_FORM_ENDPOINT'),
    newsletter: resolveExternalService(environment.NEWSLETTER_ENDPOINT, 'NEWSLETTER_ENDPOINT'),
  };
}

export const externalServices = createExternalServices({
  PUBLIC_DONATION_URL: import.meta.env.PUBLIC_DONATION_URL,
  CONTACT_FORM_ENDPOINT: import.meta.env.CONTACT_FORM_ENDPOINT,
  NEWSLETTER_ENDPOINT: import.meta.env.NEWSLETTER_ENDPOINT,
});
