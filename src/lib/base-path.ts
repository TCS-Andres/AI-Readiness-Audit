/**
 * The audit is served at itsandresdiaz.com/audit: the website rewrites /audit
 * to this app, so the app itself lives under the same base path. Next adds it
 * to routes and router calls on its own; plain asset URLs, <img> tags,
 * next/image sources and fetch calls need it added by hand.
 * Keep in sync with basePath in next.config.js.
 */
export const BASE_PATH = "/audit";

export function withBase(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
