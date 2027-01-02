import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/** Raw text of the site's global stylesheet. */
export const globalsCss = readFileSync(
  resolve(__dirname, '../../../app/[locale]/globals.css'),
  'utf8',
);

/**
 * Returns the body of the first `{ ... }` block that follows the given header, honouring nested braces.
 * @param header - Exact text that precedes the block, e.g. `@theme inline`.
 * @param options.source - CSS to search; defaults to the global stylesheet.
 * @returns Block body without the outer braces, or an empty string when the header is missing.
 */
export function getBlock(
  header: string,
  { source = globalsCss }: { source?: string } = {},
): string {
  const start = source.indexOf(header);
  if (start === -1) return '';
  const open = source.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < source.length; i++) {
    if (source[i] === '{') depth++;
    if (source[i] === '}') depth--;
    if (depth === 0) return source.slice(open + 1, i);
  }
  return '';
}

/**
 * Collects custom properties declared directly in a CSS block.
 * @param block - CSS block body.
 * @returns Map of property name (without `--`) to its trimmed, lower-cased value.
 */
export function getCustomProperties(block: string): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [, name, value] of block.matchAll(/--([\w*-]+)\s*:\s*([^;]+);/g)) {
    result[name] = value.trim().toLowerCase();
  }
  return result;
}

/**
 * Resolves the dark (default) and light theme tokens declared for `:root`.
 * @returns Custom properties of each theme; light falls back to dark for undeclared names.
 */
export function getThemeTokens(): { dark: Record<string, string>; light: Record<string, string> } {
  const withoutMedia = globalsCss.replace(/@media[^{]*\{[\s\S]*?\}\s*\}/g, '');
  const dark = getCustomProperties(getBlock(':root', { source: withoutMedia }));
  const light = {
    ...dark,
    ...getCustomProperties(
      getBlock(':root', { source: getBlock('@media (prefers-color-scheme: light)') }),
    ),
  };
  const palette = getCustomProperties(getBlock('@theme inline'));
  for (const tokens of [dark, light]) {
    for (const [role, value] of Object.entries(tokens)) {
      const alias = value.match(/^var\(--([\w-]+)\)$/);
      if (alias) tokens[role] = palette[alias[1]] ?? tokens[alias[1]];
    }
  }
  return { dark, light };
}

/** Documented "Usage" roles from `07-design-system.md`: token name → [dark, light]. */
export const USAGE_ROLES: Record<string, [string, string]> = {
  background: ['#021212', '#dcf2ef'],
  'background-inset': ['#051d1d', '#c6e9e5'],
  'background-final': ['#041a1a', '#dcf2ef'],
  'background-field': ['#021212', '#f6fcfb'],
  'background-bubble': ['#021212', '#fafefd'],
  'switch-selected': ['#0b4b4b', '#bfe6e2'],
  foreground: ['#eaf6f5', '#0c2e2e'],
  heading: ['#7ad6d2', '#0f6b68'],
  'post-title': ['#46bdb8', '#0f706d'],
  'message-success': ['#5fd07a', '#1b6b34'],
  'message-warning': ['#ddd751', '#5c5300'],
  'message-error': ['#f4827c', '#a32b2b'],
  'menu-active': ['#eb8825', '#984a05'],
  edge: ['#3f8784', '#3f8784'],
  'edge-strong': ['#7ad6d2', '#1f7a77'],
  'edge-footer-brick': ['#0b4b4b', '#a6d8d4'],
  'menu-line': ['#1d4a49', '#8cc9c4'],
  button: ['#e9942f', '#e9942f'],
  'button-hover': ['#f6a94a', '#f6a94a'],
  'button-edge': ['#7d4604', '#b9651a'],
  'button-label': ['#1e0f00', '#1e0f00'],
  illustration: ['#5cc4c0', '#86ceca'],
  'brick-turquoise': ['#2d7d7d', '#86d6d1'],
  'brick-orange': ['#eb8825', '#f8b262'],
};

/** Documented post category colours: category → dark [background, text], light [background, text]. */
export const CATEGORY_COLORS: Record<string, { dark: [string, string]; light: [string, string] }> =
  {
    backend: { dark: ['#1a0b0b', '#dd5353'], light: ['#fbe3e1', '#a32b2b'] },
    frontend: { dark: ['#042713', '#12db66'], light: ['#d8f5e3', '#0b6b35'] },
    ideas: { dark: ['#1c2a0b', '#7dc328'], light: ['#e9f6d6', '#3f6b0c'] },
    programming: { dark: ['#1d0f2b', '#ba78ff'], light: ['#efe3fb', '#6b2fb0'] },
    management: { dark: ['#2d2d11', '#dddb53'], light: ['#fbf3c4', '#5c5300'] },
  };

/**
 * Converts a `px` or `rem` length to pixels.
 * @param value - CSS length.
 * @returns Length in pixels.
 */
export function toPx(value: string): number {
  if (!/^\d+(?:\.\d+)?(?:rem|px)$/.test(value)) throw new Error(`Unsupported length: ${value}`);
  return value.endsWith('rem') ? parseFloat(value) * 16 : parseFloat(value);
}
