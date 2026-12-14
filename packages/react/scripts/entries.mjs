// Single source of truth for public entries: every folder in src/ with an index.ts is one.
// Shared by the sync script, the Vite configs and the size check.
import { existsSync, readdirSync } from 'node:fs';

export function listEntries(srcUrl) {
  return readdirSync(srcUrl, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(new URL(`${d.name}/index.ts`, srcUrl)))
    .map((d) => d.name)
    .sort();
}
