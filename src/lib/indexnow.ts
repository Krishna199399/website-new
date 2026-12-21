import { siteConfig } from "../config/site";

export const DEFAULT_INDEXNOW_KEY = "kf89a4c2e17b4d3f90a2b8c6e4d1f3a9";

export interface IndexNowPayload {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
}

/**
 * Returns the configured IndexNow verification key or the shipped static fallback key.
 */
export function getIndexNowKey(): string {
  const configured = process.env.INDEXNOW_KEY?.trim();
  if (configured && /^[a-z0-9-]{8,128}$/i.test(configured)) {
    return configured;
  }
  return DEFAULT_INDEXNOW_KEY;
}

/**
 * Builds a valid, deduplicated IndexNow submission payload scoped strictly to siteUrl's host.
 */
export function buildIndexNowPayload(
  urls: string[],
  siteUrl: string = siteConfig.siteUrl,
  key: string = getIndexNowKey()
): IndexNowPayload {
  const parsedBase = new URL(siteUrl);
  const host = parsedBase.host;
  const origin = parsedBase.origin;

  const seen = new Set<string>();
  const urlList: string[] = [];

  for (const raw of urls) {
    try {
      const candidate = new URL(raw, origin);
      if (candidate.host !== host) continue;
      const href = candidate.href;
      if (!seen.has(href)) {
        seen.add(href);
        urlList.push(href);
      }
      if (urlList.length >= 10000) break;
    } catch {
      // Ignore malformed URL entries cleanly.
    }
  }

  return {
    host,
    key,
    keyLocation: `${origin}/${key}.txt`,
    urlList,
  };
}
