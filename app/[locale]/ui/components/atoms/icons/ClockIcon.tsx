import type { IconProps } from '@/shared/interfaces/icon.interfaces';

export default function ClockIcon(props: IconProps) {
  const { size = 15, className = 'fill-[#DDDDFF]' } = props;

  return (
    <svg
      className={className}
      width={size}
      height={(size * 18) / 15}
      viewBox="0 0 15 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M10 0H5V1.66667H10V0ZM6.66667 10.8333H8.33333V5.83333H6.66667V10.8333ZM13.3583 5.31667L14.5417 4.13333C14.1833 3.70833 13.7917 3.30833 13.3667 2.95833L12.1833 4.14167C10.8917 3.10833 9.26667 2.49167 7.5 2.49167C3.35833 2.49167 0 5.85 0 9.99167C0 14.1333 3.35 17.4917 7.5 17.4917C11.65 17.4917 15 14.1333 15 9.99167C15 8.23333 14.3833 6.60833 13.3583 5.31667ZM7.5 15.8333C4.275 15.8333 1.66667 13.225 1.66667 10C1.66667 6.775 4.275 4.16667 7.5 4.16667C10.725 4.16667 13.3333 6.775 13.3333 10C13.3333 13.225 10.725 15.8333 7.5 15.8333Z" />
    </svg>
  );
}
