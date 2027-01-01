import type { IconProps } from '@/shared/interfaces/icon.interfaces';

export default function FullStackIcon(props: IconProps) {
  const { size = 20, className = 'fill-[#BA78FF]' } = props;

  return (
    <svg
      className={className}
      width={size}
      height={(size * 12) / 20}
      viewBox="0 0 20 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M7.4 10.6L2.8 6L7.4 1.4L6 0L0 6L6 12L7.4 10.6ZM12.6 10.6L17.2 6L12.6 1.4L14 0L20 6L14 12L12.6 10.6Z" />
    </svg>
  );
}
