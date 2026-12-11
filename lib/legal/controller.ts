/**
 * The entity responsible for personal information, shown on /privacy. Set legalName and abn to real values to show them; while null the
 * privacy page omits those two lines rather than showing a placeholder.
 */
export const PRIVACY_CONTROLLER = {
  legalName: null as string | null,
  abn: null as string | null,
  location: "Brisbane, Queensland, Australia",
  contactEmail: "hello@logivisa.com",
};
