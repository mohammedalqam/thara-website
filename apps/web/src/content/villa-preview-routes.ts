import type { Villa } from "./villas";

// Private editorial routes only. No approved production slug or redirect implied.
const previewPaths = {
  featured: "/villas/preview-featured",
  reef: "/villas/preview-reef",
  anaqa: "/villas/preview-anaqa",
  hudoo: "/villas/preview-hudoo",
} as const satisfies Record<Villa["key"], string>;

export function villaPreviewPath(key: Villa["key"]) {
  return previewPaths[key];
}
