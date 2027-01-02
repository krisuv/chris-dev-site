import { ReactNode } from 'react';

interface SectionTemplateProps {
  children: ReactNode;
  className?: string;
}

/**
 * Shared page container: centred, at most 1269 px wide, with the 20/40/111 px side margins.
 * @param props.children - Content displayed inside the section margins.
 * @param props.className - Extra classes for the section.
 * @returns The section wrapping its children.
 */
const SectionTemplate = (props: SectionTemplateProps) => {
  const { className = '', children } = props;
  return (
    <section className={`w-full max-w-[1269px] mx-auto px-(--page-margin) ${className}`}>
      {children}
    </section>
  );
};

export default SectionTemplate;
