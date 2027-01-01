import type { IconProps } from '@/shared/interfaces/icon.interfaces';

export default function PhilosophyIcon(props: IconProps) {
  const { size = 18, className = 'fill-[#7DC328]' } = props;

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M2.6625 14.3176L3.72 15.3751L5.0625 14.0251L4.005 12.9676L2.6625 14.3176ZM8.25 15.0001H9.75V17.2501H8.25V15.0001ZM0.75 8.2501H3V9.7501H0.75V8.2501ZM9.75 3.0376V6.0076L10.5 6.4426C11.43 6.9826 12 7.9726 12 9.0376C12 10.6951 10.6575 12.0376 9 12.0376C7.3425 12.0376 6 10.6951 6 9.0376C6 7.9726 6.5775 6.9826 7.5 6.4426L8.25 6.0076V3.0376H9.75ZM11.25 1.5376H6.75V5.1451C5.4075 5.9251 4.5 7.3726 4.5 9.0376C4.5 11.5201 6.5175 13.5376 9 13.5376C11.4825 13.5376 13.5 11.5201 13.5 9.0376C13.5 7.3726 12.5925 5.9251 11.25 5.1451V1.5376ZM15 8.2501H17.25V9.7501H15V8.2501ZM12.93 14.0326L14.2725 15.3826L15.33 14.3251L13.98 12.9826L12.93 14.0326Z" />
    </svg>
  );
}
