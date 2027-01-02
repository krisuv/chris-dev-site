import { expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Page from '../../../app/[locale]/page';
import { NextIntlClientProvider } from 'next-intl';
import messages from '../../../messages/en.json';

// Render the slides without initializing Embla's browser-only APIs in jsdom.
vi.mock('embla-carousel-react', () => ({
  default: () => [null, undefined],
}));

test('Page', () => {
  render(
    <NextIntlClientProvider locale="en" messages={messages}>
      <Page />
    </NextIntlClientProvider>,
  );
  expect(screen.getByRole('main')).toBeDefined();
});
