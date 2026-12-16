/** Read-only coordination with parallel-r19-navigation ea06acc and its route manifest.
 * No draft branch is merged. Enable a route only in the future integration commit
 * that actually includes and qualifies its page; an empty allowlist keeps this preview valid.
 */
export const homeRouteCandidates = {
  collection: "/villas",
  featured: "/villas/preview-featured",
  reef: "/villas/preview-reef",
  anaqa: "/villas/preview-anaqa",
  hudoo: "/villas/preview-hudoo",
  owners: "/owners",
} as const;
export type HomeRouteKey = keyof typeof homeRouteCandidates;
const integratedHomepageRoutes: readonly HomeRouteKey[] = [];
export function integratedHomeHref(key: HomeRouteKey): string | null {
  return integratedHomepageRoutes.includes(key)
    ? homeRouteCandidates[key]
    : null;
}
