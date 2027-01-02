import { ComponentProps } from 'react';

/**
 * Main call-to-action button shaped like a brick seen from above: thick right and bottom edges that
 * shrink when pressed.
 * @param props - Remaining native properties are forwarded to the button.
 * @param props.className - Extra classes appended to the brick styles.
 * @param props.type - Native button type, defaults to `button`.
 * @returns The styled button.
 */
export default function BrickButton({
  className = '',
  type = 'button',
  ...props
}: ComponentProps<'button'>) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center h-[52px] min-w-11 px-md rounded-md border-2 border-r-[7px] border-b-[7px] border-button-edge bg-button text-button-label font-heading text-lg leading-[1.4] font-extrabold hover:bg-button-hover active:border-r-[3px] active:border-b-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading ${className}`}
      {...props}
    />
  );
}
