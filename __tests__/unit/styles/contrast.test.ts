import { describe, expect, it } from 'vitest';
import { calculateColorContrastRatio, convertHEXToRGB } from '@/app/[locale]/lib/utils/style.utils';
import type { HEXColor } from '@/shared/types';
import { CATEGORY_COLORS, getThemeTokens } from '../helpers/globalsCss';

/** Foreground and background roles tested together, including each category chip pair. */
const TEXT_PAIRS: [string, string][] = [
  ['foreground', 'background'],
  ['foreground', 'background-inset'],
  ['foreground', 'background-final'],
  ['foreground', 'background-field'],
  ['foreground', 'switch-selected'],
  ['heading', 'background'],
  ['heading', 'background-inset'],
  ['heading', 'background-final'],
  ['post-title', 'background'],
  ['message-success', 'background'],
  ['message-warning', 'background'],
  ['message-error', 'background'],
  ['menu-active', 'background'],
  ['button-label', 'button'],
  ...Object.keys(CATEGORY_COLORS).map((name): [string, string] => [
    `category-${name}-text`,
    `category-${name}-background`,
  ]),
];

describe('T4 contrast', () => {
  for (const [theme, tokens] of Object.entries(getThemeTokens())) {
    it.each(TEXT_PAIRS)(`${theme}: %s on %s reaches 4.5:1`, (text, background) => {
      const ratio = calculateColorContrastRatio(
        convertHEXToRGB(tokens[text] as HEXColor),
        convertHEXToRGB(tokens[background] as HEXColor),
      );
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    });
  }
});
