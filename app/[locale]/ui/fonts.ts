import { DM_Sans, Merriweather_Sans } from 'next/font/google';

/** Merriweather Sans for headings, buttons and logo lettering. */
export const merriweatherSans = Merriweather_Sans({
  variable: '--font-merriweather-sans',
  subsets: ['latin', 'latin-ext'],
});

/** DM Sans for body copy and everything else. */
export const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin', 'latin-ext'],
});
