import { BlogCategory } from '@/shared/interfaces/blog.interfaces';
import type { IconComponent } from '@/shared/interfaces/icon.interfaces';
import BackendIcon from '../atoms/icons/BackendIcon';
import FrontendIcon from '../atoms/icons/FrontendIcon';
import FullStackIcon from '../atoms/icons/FullStackIcon';
import ManagementIcon from '../atoms/icons/ManagementIcon';
import PhilosophyIcon from '../atoms/icons/PhilosophyIcon';

export interface BlogCategoryChipProps {
  category: BlogCategory;
  className?: string;
}

const blogCategoryChipStyles: Record<BlogCategory, string> = {
  [BlogCategory.FRONTEND]: 'bg-success-700 text-success-200',
  [BlogCategory.BACKEND]: 'bg-error-700 text-error-200',
  [BlogCategory.FULL_STACK]: 'bg-warning-700 text-warning-200',
  [BlogCategory.MANAGEMENT]: 'bg-secondary-700 text-secondary-200',
  [BlogCategory.PHILOSOPHY]: 'bg-accent-700 text-accent-100',
};

const blogCategoryIcons: Record<BlogCategory, IconComponent> = {
  [BlogCategory.FRONTEND]: FrontendIcon,
  [BlogCategory.BACKEND]: BackendIcon,
  [BlogCategory.FULL_STACK]: FullStackIcon,
  [BlogCategory.MANAGEMENT]: ManagementIcon,
  [BlogCategory.PHILOSOPHY]: PhilosophyIcon,
};

const blogCategoryIconStyles: Record<BlogCategory, string> = {
  [BlogCategory.FRONTEND]: 'fill-success-200',
  [BlogCategory.BACKEND]: 'stroke-error-200',
  [BlogCategory.FULL_STACK]: 'fill-warning-200',
  [BlogCategory.MANAGEMENT]: 'fill-secondary-200',
  [BlogCategory.PHILOSOPHY]: 'fill-accent-100',
};

export default function BlogCategoryChip(props: BlogCategoryChipProps) {
  const { category, className = '' } = props;
  const Icon = blogCategoryIcons[category];

  return (
    <div
      className={`min-w-21 w-fit py-0.5 pl-3 pr-4 flex gap-1 items-center justify-center rounded-bl-[13px] rounded-tr-[13px] ${blogCategoryChipStyles[category]} ${className}`}
    >
      <Icon className={blogCategoryIconStyles[category]} />
      <p className="font-code font-bold text-sm">{category}</p>
    </div>
  );
}
