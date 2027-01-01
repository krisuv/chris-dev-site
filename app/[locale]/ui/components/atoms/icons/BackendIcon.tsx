import type { IconProps } from '@/shared/interfaces/icon.interfaces';

export default function BackendIcon(props: IconProps) {
  const { size = 14, className = 'stroke-[#DD5353]' } = props;

  return (
    <svg
      className={className}
      width={size}
      height={(size * 15) / 14}
      viewBox="0 0 14 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12.75 2.75C12.75 3.85457 10.0637 4.75 6.75 4.75C3.43629 4.75 0.75 3.85457 0.75 2.75M12.75 2.75C12.75 1.64543 10.0637 0.75 6.75 0.75C3.43629 0.75 0.75 1.64543 0.75 2.75M12.75 2.75V12.0833C12.75 13.19 10.0833 14.0833 6.75 14.0833C3.41667 14.0833 0.75 13.19 0.75 12.0833V2.75M12.75 7.41667C12.75 8.52333 10.0833 9.41667 6.75 9.41667C3.41667 9.41667 0.75 8.52333 0.75 7.41667"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
