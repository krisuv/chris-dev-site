import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import SectionTemplate from './ui/components/templates/SectionTemplate';

/**
 * Minimal "page not found" screen.
 * @returns The 404 page content.
 */
export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <main>
      <SectionTemplate className="flex flex-col gap-sm py-2xl">
        <p className="text-menu-active font-extrabold">{t('code')}</p>
        <h1>{t('title')}</h1>
        <p>{t('description')}</p>
        <Link href="/" className="text-heading underline w-fit">
          {t('home')}
        </Link>
      </SectionTemplate>
    </main>
  );
}
