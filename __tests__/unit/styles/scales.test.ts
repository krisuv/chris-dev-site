import { describe, expect, it } from 'vitest';
import { getBlock, getCustomProperties, toPx } from '../helpers/globalsCss';

/**
 * Lists the pixel values of theme tokens with the given prefix, ignoring resets.
 * @param prefix - Token prefix such as `spacing-`.
 * @returns Sorted pixel values.
 */
function getScale(prefix: string): number[] {
  return Object.entries(getCustomProperties(getBlock('@theme inline')))
    .filter(([name, value]) => name.startsWith(prefix) && value !== 'initial')
    .map(([, value]) => toPx(value))
    .sort((a, b) => a - b);
}

describe('T8 spacing and radius scales', () => {
  it('defines the spacing scale', () => {
    expect(getScale('spacing-')).toEqual([8, 10, 16, 26, 34, 44, 72]);
  });

  it('defines the radius scale', () => {
    expect(getScale('radius-')).toEqual([5, 8, 18]);
  });
});
