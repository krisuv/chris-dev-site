vi.mock('next-intl/server', () => ({ setRequestLocale: vi.fn() }));
import { describe, expect, it, vi } from 'vitest';
import { isValidElement, type ReactElement } from 'react';
import { getBlock, getCustomProperties, globalsCss, toPx } from '../helpers/globalsCss';

const fontCalls = vi.hoisted(
  () => [] as { family: string; options: { variable: string; subsets: string[] } }[],
);

vi.mock('next/font/google', () => {
  /**
   * Creates a mock recording the configured font options.
   * @param family - Next font export name.
   * @returns A loader returning mock font classes.
   */
  function factory(family: string) {
    return (options: { variable: string; subsets: string[] }) => {
      fontCalls.push({ family, options });
      return { variable: `var-${options.variable}`, className: family };
    };
  }
  const families = [
    'DM_Sans',
    'Merriweather_Sans',
    'JetBrains_Mono',
    'Roboto',
    'Roboto_Mono',
    'Space_Grotesk',
  ];
  return Object.fromEntries(families.map((family) => [family, factory(family)]));
});
vi.mock('next/navigation', () => ({ notFound: vi.fn() }));
vi.mock('@/app/[locale]/ui/components/organisms/Header', () => ({ default: () => null }));
vi.mock('@/app/[locale]/ui/components/organisms/Footer', () => ({ default: () => null }));

/**
 * Returns the declarations of the first base-layer rule whose selector list matches exactly.
 * @param selector - Selector list as written in `globals.css`, whitespace-insensitive.
 * @returns Declarations body, or an empty string when no rule matches.
 */
function getBaseRule(selector: string): string {
  const base = getBlock('@layer base');
  const wanted = selector.replace(/\s+/g, '');
  for (const [, selectors, body] of base.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (selectors.replace(/\s+/g, '') === wanted) return body;
  }
  return '';
}

/**
 * Reads one declaration value from a rule body.
 * @param body - Rule declarations.
 * @param property - CSS property name.
 * @returns Trimmed value, or undefined when absent.
 */
function getDeclaration(body: string, property: string): string | undefined {
  return new RegExp(`(?:^|[;\\s])${property}\\s*:\\s*([^;]+);`).exec(body)?.[1].trim();
}

describe('T5 fonts wired', () => {
  it('configures only Merriweather Sans and DM Sans with latin-ext', async () => {
    const fonts = await import('@/app/[locale]/ui/fonts');
    expect(fontCalls.map((call) => call.family).sort()).toEqual(['DM_Sans', 'Merriweather_Sans']);
    expect(Object.keys(fonts).sort()).toEqual(['dmSans', 'merriweatherSans']);
    for (const call of fontCalls) expect(call.options.subsets).toContain('latin-ext');
  });

  it('applies only those variables to <body>', async () => {
    const { default: LocaleLayout } = await import('@/app/[locale]/layout');
    const html = (await LocaleLayout({
      children: null,
      params: Promise.resolve({ locale: 'en' }),
    })) as ReactElement<{ children: ReactElement<{ className: string }> }>;
    const body = html.props.children;
    expect(isValidElement(body)).toBe(true);
    const variables = body.props.className.split(/\s+/).filter((name) => name.startsWith('var-'));
    expect(variables.sort()).toEqual(['var---font-dm-sans', 'var---font-merriweather-sans']);
  });

  it('resolves headings and buttons to Merriweather Sans and body text to DM Sans', () => {
    const theme = getCustomProperties(getBlock('@theme inline'));
    expect(theme['font-heading']).toBe('var(--font-merriweather-sans)');
    expect(theme['font-sans']).toBe('var(--font-dm-sans)');
    expect(getDeclaration(getBaseRule('h1, h2, h3, h4, h5, h6, button'), 'font-family')).toBe(
      'var(--font-heading)',
    );
    expect(getDeclaration(getBaseRule('body'), 'font-family')).toBe('var(--font-sans)');
    expect(globalsCss).not.toMatch(/roboto|grotesk|jetbrains/i);
  });
});

describe('T6 type scale', () => {
  it('limits font-size tokens to the documented scale', () => {
    const theme = getCustomProperties(getBlock('@theme inline'));
    expect(theme['text-*']).toBe('initial');
    const sizes = Object.entries(theme)
      .filter(([name]) => /^text-[\w]+$/.test(name))
      .map(([, value]) => toPx(value))
      .sort((a, b) => a - b);
    expect(sizes).toEqual([14, 16, 18, 20, 24, 28, 32, 36, 42]);
  });

  it('sets body to 16 px, line height 2 and 0.36 px letter spacing', () => {
    const body = getBaseRule('body');
    expect(toPx(getDeclaration(body, 'font-size') ?? '')).toBe(16);
    expect(getDeclaration(body, 'line-height')).toBe('2');
    expect(getDeclaration(body, 'letter-spacing')).toBe('0.36px');
  });

  it('sets headings to weight 800, line height 1.2 and -1 px letter spacing', () => {
    const headings = getBaseRule('h1, h2, h3, h4, h5, h6');
    expect(getDeclaration(headings, 'font-weight')).toBe('800');
    expect(getDeclaration(headings, 'line-height')).toBe('1.2');
    expect(getDeclaration(headings, 'letter-spacing')).toBe('-1px');
  });
});
