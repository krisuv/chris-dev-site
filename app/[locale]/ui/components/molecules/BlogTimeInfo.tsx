import ClockIcon from '../atoms/icons/ClockIcon';

export interface BlogTimeInfoProps {
  publishedAt: Date;
  minutesToRead: number;
}

export default function BlogTimeInfo(props: BlogTimeInfoProps) {
  const { minutesToRead, publishedAt } = props;

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <time dateTime={publishedAt.toDateString()}>{publishedAt.toDateString()}</time>
      <p className="flex items-center gap-1">
        <ClockIcon />
        {minutesToRead} to read
      </p>
    </div>
  );
}
