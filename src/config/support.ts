export interface SupportConfig {
  readonly associationUrl: `https://${string}`;
  readonly donationUrl: `https://${string}`;
  readonly membershipUrl: `https://${string}`;
}

export const supportConfig = {
  /*
   * La page officielle de l’association est utilisée pour le soutien tant
   * qu’un formulaire de don autonome n’est pas publié par l’association.
   * Une future campagne pourra être branchée en ne modifiant que cette URL.
   */
  associationUrl: 'https://www.helloasso.com/associations/choeurs-byzantins',
  donationUrl: 'https://www.helloasso.com/associations/choeurs-byzantins',
  membershipUrl:
    'https://www.helloasso.com/associations/choeurs-byzantins/adhesions/adhesion-choeurs-byzantins',
} as const satisfies SupportConfig;
