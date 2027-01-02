import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import ReadingColumn from '@/app/[locale]/ui/components/templates/ReadingColumn';
import { getBlock, getCustomProperties } from '../helpers/globalsCss';

describe('T12 reading column', () => {
  it('applies side margins, a centred 760 px max width and passes className', () => {
    render(
      <ReadingColumn className="extra">
        <p>Text</p>
      </ReadingColumn>,
    );
    const column = screen.getByText('Text').parentElement;
    const width = getCustomProperties(getBlock(':root'))['reading-width'];
    expect(getBlock('  p {')).toContain('max-width: var(--reading-width)');
    expect(column?.className).toContain('var(--reading-width)');
    const classes = column?.className.replace('var(--reading-width)', width).split(/\s+/) ?? [];
    expect(classes).toEqual(
      expect.arrayContaining([
        'px-(--page-margin)',
        'mx-auto',
        'max-w-[calc(760px+2*var(--page-margin))]',
        'extra',
      ]),
    );
  });
});
