import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { getThemeTokens } from '../helpers/globalsCss';
import BrickButton from '@/app/[locale]/ui/components/atoms/BrickButton';

describe('T13 brick button states', () => {
  it('renders the brick shape, label, hover, pressed and focus styles', () => {
    render(<BrickButton>Contact</BrickButton>);
    const button = screen.getByRole('button', { name: 'Contact' });
    expect(button.className.split(/\s+/)).toEqual(
      expect.arrayContaining([
        'h-[52px]',
        'min-w-11',
        'border-2',
        'border-r-[7px]',
        'border-b-[7px]',
        'border-button-edge',
        'bg-button',
        'text-button-label',
        'font-heading',
        'text-lg',
        'font-extrabold',
        'hover:bg-button-hover',
        'active:border-r-[3px]',
        'active:border-b-[3px]',
        'focus-visible:outline-2',
        'focus-visible:outline-offset-2',
        'focus-visible:outline-heading',
      ]),
    );
  });

  it('uses the documented hover and label colours in both themes', () => {
    const { dark, light } = getThemeTokens();
    expect([dark['button-hover'], light['button-hover']]).toEqual(['#f6a94a', '#f6a94a']);
    expect([dark['button-label'], light['button-label']]).toEqual(['#1e0f00', '#1e0f00']);
  });
});
