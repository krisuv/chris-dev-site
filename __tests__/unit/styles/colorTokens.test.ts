import { describe, expect, it } from 'vitest';
import {
  CATEGORY_COLORS,
  USAGE_ROLES,
  getBlock,
  getThemeTokens,
  globalsCss,
} from '../helpers/globalsCss';

const { dark, light } = getThemeTokens();

describe('T1 dark roles', () => {
  it.each(Object.entries(USAGE_ROLES))('%s has its documented dark value', (role, [value]) => {
    expect(dark[role]).toBe(value);
  });

  it('uses the neutral 950 palette shade for the dark background', () => {
    expect(getBlock('@theme inline')).toContain('--color-neutral-950: #021212');
    expect(getBlock(':root')).toContain('--background: var(--color-neutral-950)');
  });

  it('exposes every role as a Tailwind colour', () => {
    const theme = getBlock('@theme inline');
    for (const role of Object.keys(USAGE_ROLES)) {
      expect(theme).toContain(`--color-${role}: var(--${role})`);
    }
  });

  it('keeps legacy accent utilities linked to theme roles', () => {
    expect(globalsCss).not.toMatch(/oklch/);
    expect(globalsCss).toContain('--color-accent-400: var(--heading)');
  });
});

describe('T2 light roles', () => {
  it.each(Object.entries(USAGE_ROLES))('%s has its documented light value', (role, [, value]) => {
    expect(light[role]).toBe(value);
  });
});

describe('T3 status and category colours', () => {
  it('uses status shade 400 in dark and 700 in light', () => {
    const theme = getBlock('@theme inline');
    for (const status of ['success', 'warning', 'error']) {
      expect(theme).toMatch(
        new RegExp(`--color-${status}-400:\\s*${USAGE_ROLES[`message-${status}`][0]}`),
      );
      expect(theme).toMatch(
        new RegExp(`--color-${status}-700:\\s*${USAGE_ROLES[`message-${status}`][1]}`),
      );
    }
  });

  it.each(Object.entries(CATEGORY_COLORS))(
    '%s has its background and text pair in each theme',
    (name, colors) => {
      expect([dark[`category-${name}-background`], dark[`category-${name}-text`]]).toEqual(
        colors.dark,
      );
      expect([light[`category-${name}-background`], light[`category-${name}-text`]]).toEqual(
        colors.light,
      );
    },
  );
});
