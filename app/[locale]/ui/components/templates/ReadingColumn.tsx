import { ReactNode } from 'react';

interface ReadingColumnProps {
  children: ReactNode;
  className?: string;
}

/**
 * Centred column for long-form text: the shared side margins around content at the paragraph width limit.
 * @param props.children - Content of the column.
 * @param props.className - Extra classes for the column.
 * @returns The column wrapping its children.
 */
export default function ReadingColumn({ children, className = '' }: ReadingColumnProps) {
  return (
    <div
      className={`w-full mx-auto max-w-[calc(var(--reading-width)+2*var(--page-margin))] px-(--page-margin) ${className}`}
    >
      {children}
    </div>
  );
}
