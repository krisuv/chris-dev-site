import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import Scene from '@/app/[locale]/ui/components/organisms/Scene';

describe('T10 scene variant', () => {
  it('shows the night artwork by default and the day artwork for the light theme, hidden from assistive tech', () => {
    const { container } = render(<Scene />);
    const root = container.firstElementChild;
    const [light, defaults] = readFileSync('public/scenes/tree.svg', 'utf8').split('</style>');
    const img = container.querySelector('img');

    expect(root?.getAttribute('aria-hidden')).toBe('true');
    expect(img?.getAttribute('src')).toBe('/scenes/tree.svg');
    expect(img?.style.colorScheme).toBe('dark light');
    expect(defaults.match(/#[a-f0-9]{6}/g)).toEqual([
      '#021212',
      '#246868',
      '#021212',
      '#5cc4c0',
      '#8fd8d3',
    ]);
    expect(light).toContain('@media (prefers-color-scheme: light)');
    expect(light).toContain('opacity: 0.9');
    expect(light.match(/#[a-f0-9]{6}/g)).toEqual([
      '#b4dfdb',
      '#e9f7f5',
      '#2c7c79',
      '#8ad7d2',
      '#ecf9f7',
    ]);
    expect(img?.getAttribute('alt')).toBe('');
  });
});
