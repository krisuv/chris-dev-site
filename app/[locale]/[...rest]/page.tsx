import { notFound } from 'next/navigation';

/**
 * Catch-all for unknown paths inside a locale, so they render the localized `not-found.tsx`.
 */
export default function CatchAllPage() {
  notFound();
}
