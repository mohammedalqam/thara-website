/** R19 integrated private-preview routes. No approved production slug implied. */
export const homeRouteCandidates = {
  collection: "/villas",
  featured: "/villas/preview-featured",
  reef: "/villas/preview-reef",
  anaqa: "/villas/preview-anaqa",
  hudoo: "/villas/preview-hudoo",
  owners: "/owners",
} as const;
export type HomeRouteKey = keyof typeof homeRouteCandidates;
const integratedHomepageRoutes: readonly HomeRouteKey[] = ["collection", "featured", "reef", "anaqa", "hudoo", "owners"];
export function integratedHomeHref(key: HomeRouteKey): string | null {
  return integratedHomepageRoutes.includes(key)
    ? homeRouteCandidates[key]
    : null;
}
