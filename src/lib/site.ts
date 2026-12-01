export const SITE_URL = "https://mistysys.com";

export const REPO_URL = "https://github.com/misty-org/misty";
export const RELEASES_URL = `${REPO_URL}/releases`;
export const DISCORD_URL = "https://discord.gg/B5WgSw6uX";

export const CLOUD_HOST = import.meta.env.DEV ? "dev-api.mistysys.com" : "api.mistysys.com";

export const BILLING_URL = import.meta.env.DEV ? "http://127.0.0.1:8091" : "https://billing.mistysys.com";

export const CLOUD_CHECKOUT_URL = `${BILLING_URL}/checkout`;

export const ACCOUNT_SUBSCRIPTION_URL = `${BILLING_URL}/account/subscription`;

export const ACCOUNT_PORTAL_URL = `${BILLING_URL}/account/portal`;

export const SUBSCRIPTION_SETTINGS_PATH = "/settings/subscription";

export const SUPPORT_EMAIL = "support@mistysys.com";

const DOCS_PREFIX = "/docs";

export function isDocsPath(to: string): boolean {
  return to === DOCS_PREFIX || /^\/docs[/#?]/.test(to);
}
