import { expect, test } from '@playwright/test';
import { BASE_URL } from './baseUrl';

const CASES = [
  { width: 320, title: 28, padding: 20 },
  { width: 720, title: 36, padding: 40 },
  { width: 1269, title: 42, padding: 111 },
];

test.describe('T9 side margins', () => {
  for (const { width, title, padding } of CASES) {
    test(`uses ${padding} px side margins at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${BASE_URL}/en`);
      await page
        .locator('main > section')
        .first()
        .evaluate((section) => section.prepend(document.createElement('h1')));
      await expect(page.locator('main h1')).toHaveCSS('font-size', `${title}px`);
      const container = page.locator('main > section').first();
      const style = await container.evaluate((el) => {
        const { paddingLeft, paddingRight } = getComputedStyle(el);
        return { paddingLeft, paddingRight };
      });
      expect(parseFloat(style.paddingLeft)).toBe(padding);
      expect(parseFloat(style.paddingRight)).toBe(padding);
    });
  }

  test('keeps content centred without stretching at 1600 px', async ({ page }) => {
    await page.setViewportSize({ width: 1600, height: 900 });
    await page.goto(`${BASE_URL}/en`);
    const box = await page.locator('main > section').first().boundingBox();
    expect(box?.width).toBe(1269);
    expect(Math.round(box!.x)).toBe(Math.round((1600 - 1269) / 2));
  });
});
