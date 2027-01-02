import { expect, test } from '@playwright/test';
import { BASE_URL } from './baseUrl';

const GLYPHS = 'ąćęłńóśźż ĄĆĘŁŃÓŚŹŻ äöüß ÄÖÜ';

for (const locale of ['pl', 'de']) {
  test(`T7 ${locale}: headings and body text render Polish and German glyphs in the site fonts`, async ({
    page,
  }, testInfo) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${BASE_URL}/${locale}`);
    await page
      .locator('main')
      .evaluate((main) =>
        main.prepend(document.createElement('p'), document.createElement('button')),
      );
    await expect(page.locator('main button').first()).toHaveCSS(
      'font-family',
      /Merriweather[ _]Sans/,
    );
    const result = await page.evaluate(async (glyphs) => {
      const heading = document.querySelector('h1, h2')!;
      const paragraph = document.querySelector('main p')!;
      heading.textContent = glyphs;
      paragraph.textContent = glyphs;
      /**
       * Loads the glyph sample using the rendered font.
       * @param element - Heading or paragraph containing the sample.
       * @returns Family, face count and font availability.
       */
      async function check(element: Element) {
        const style = getComputedStyle(element);
        const font = `${style.fontWeight} 16px ${style.fontFamily}`;
        const faces = await document.fonts.load(font, glyphs);
        await document.fonts.ready;
        return {
          family: style.fontFamily,
          loaded: faces.length,
          ok: document.fonts.check(font, glyphs),
        };
      }
      return { heading: await check(heading), body: await check(paragraph) };
    }, GLYPHS);

    expect(result.heading.family).toMatch(/Merriweather[ _]Sans/);
    expect(result.body.family).toMatch(/DM[ _]Sans/);
    for (const font of [result.heading, result.body]) {
      expect(font.loaded).toBeGreaterThan(0);
      expect(font.ok).toBe(true);
    }
    for (const [sample, selector] of Object.entries({ heading: 'h1, h2', body: 'main p' })) {
      await testInfo.attach(`glyphs-${locale}-${sample}`, {
        body: await page.locator(selector).first().screenshot({
          style: 'h1, h2 { text-shadow: none !important }',
        }),
        contentType: 'image/png',
      });
    }
  });
}
