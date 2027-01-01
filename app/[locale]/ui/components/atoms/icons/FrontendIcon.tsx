import type { IconProps } from '@/shared/interfaces/icon.interfaces';

export default function FrontendIcon(props: IconProps) {
  const { size = 17, className = 'fill-[#12DB66]' } = props;

  return (
    <svg
      className={className}
      width={size}
      height={(size * 14) / 17}
      viewBox="0 0 17 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M15.3 0H1.7C0.765 0 0.00849999 0.7875 0.00849999 1.75L0 12.25C0 13.2125 0.765 14 1.7 14H15.3C16.235 14 17 13.2125 17 12.25V1.75C17 0.7875 16.235 0 15.3 0ZM1.7 4.375H10.625V7.4375H1.7V4.375ZM1.7 9.1875H10.625V12.25H1.7V9.1875ZM15.3 12.25H12.325V4.375H15.3V12.25Z" />
    </svg>
  );
}
