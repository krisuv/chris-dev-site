import { expect, test, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Page from '../../../app/[locale]/page';
import { NextIntlClientProvider } from 'next-intl';
import de from '../../../messages/de.json';
import pl from '../../../messages/pl.json';
import en from '../../../messages/en.json';

// Render the slides without initializing Embla's browser-only APIs in jsdom.
vi.mock('embla-carousel-react', () => ({
  default: () => [null, undefined],
}));

test.each(Object.entries({ en, pl, de }))('T17 %s Home keeps only the blog', (locale, messages) => {
  const { unmount } = render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Page />
    </NextIntlClientProvider>,
  );
  expect(screen.getByRole('main')).toBeDefined();
  expect(screen.getByRole('heading', { name: 'Check out my blog' })).toBeDefined();
  expect(screen.getByRole('main').querySelectorAll('section')).toHaveLength(1);
  unmount();
});
