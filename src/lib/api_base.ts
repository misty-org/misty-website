const MISTY_API_BASE = "https://api.mistysys.com/v1";

export function resolveAPIBase(
  rawAPIBase = import.meta.env.MISTY_PUBLIC_API_URL,
) {
  const configuredAPIBase = rawAPIBase?.trim().replace(/\/+$/, "");
  return configuredAPIBase || MISTY_API_BASE;
}

export const apiBase = resolveAPIBase();
