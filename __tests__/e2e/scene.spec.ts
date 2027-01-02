import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import Scene from '../../app/[locale]/ui/components/organisms/Scene';
import { expect, test } from '@playwright/test';
import { BASE_URL } from './baseUrl';

/** Render the real component once for all viewport and theme combinations. */
const sceneMarkup = renderToStaticMarkup(createElement(Scene));

for (const colorScheme of ['dark', 'light'] as const) {
  for (const width of [320, 720, 1269]) {
    test(`T11 ${width} ${colorScheme}: the scene darkens at the top and fades into the page background`, async ({
      page,
    }, testInfo) => {
      await page.emulateMedia({ colorScheme });
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${BASE_URL}/en`);
      await page.locator('main').evaluate((main, markup) => {
        main.innerHTML = markup;
        Object.assign(document.querySelector('header')!.style, {
          position: 'absolute',
          inset: '0 0 auto',
          zIndex: '1',
        });
      }, sceneMarkup);
      const scene = page.locator('[data-scene]');
      await expect(scene).toBeVisible();
      const illustration = scene.locator('img');
      await expect(illustration).toBeVisible();
      expect(
        await illustration.evaluate(async (img: HTMLImageElement) => {
          await img.decode();
          return img.naturalWidth > 0 && img.naturalHeight > 0;
        }),
      ).toBe(true);

      const { background, fade } = await scene.evaluate((el) => {
        const overlay = el.querySelector('[data-scene-fade]')!;
        return {
          background: getComputedStyle(document.body).backgroundColor,
          fade: getComputedStyle(overlay).backgroundImage,
        };
      });
      const stops = fade.match(/rgba?\([^)]*\)|color\([^)]*\)/g) ?? [];
      expect(fade).toMatch(/^linear-gradient/);
      expect(stops.at(0)).toBe(background);
      expect(stops.at(-1)).toBe(background);

      const header = page.locator('header');
      const bounds = await header.boundingBox();
      const art = await scene.boundingBox();
      expect(bounds!.y).toBe(art!.y);
      expect(bounds!.height).toBeLessThan(art!.height);
      await header.locator('nav a').first().click({ trial: true });
      const screenshot = await page.screenshot({ clip: art! });
      const { brightness, detail } = await page.evaluate(async (data) => {
        const image = new Image();
        image.src = `data:image/png;base64,${data}`;
        await image.decode();
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d')!;
        context.drawImage(image, 0, image.height / 2, image.width, 1, 0, 0, 1, 1);
        const brightness = context.getImageData(0, 0, 1, 1).data[0];
        context.drawImage(image, 0, image.height / 2, image.width, image.height / 4, 0, 0, 300, 75);
        const pixels = context.getImageData(0, 0, 300, 75).data;
        const green = pixels.filter((_, index) => index % 4 === 1);
        return { brightness, detail: Math.max(...green) - Math.min(...green) };
      }, screenshot.toString('base64'));
      expect(detail).toBeGreaterThan(20);
      expect(brightness > 120).toBe(colorScheme === 'light');
      await testInfo.attach(`scene-${colorScheme}-${width}`, {
        body: screenshot,
        contentType: 'image/png',
      });
    });
  }
}
