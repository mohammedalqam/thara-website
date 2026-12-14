import { readFileSync } from "node:fs";
import { join } from "node:path";
// Build/server only. Swatch labels read the same CSS values as the components.
const source = readFileSync(
  join(process.cwd(), "src/styles/tokens.css"),
  "utf8",
);
export function readColorToken(name: string): string {
  const value = new Map(
    [...source.matchAll(/--(color-[\w-]+):\s*(#[\da-f]{6})/gi)].map((match) => [
      match[1],
      match[2],
    ]),
  ).get(`color-${name}`);
  if (!value) throw new Error(`Unknown color token: ${name}`);
  return value;
}
