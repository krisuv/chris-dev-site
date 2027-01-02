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
  [BlogCategory.FRONTEND]: 'bg-category-frontend-background text-category-frontend-text',
  [BlogCategory.BACKEND]: 'bg-category-backend-background text-category-backend-text',
  [BlogCategory.FULL_STACK]: 'bg-category-programming-background text-category-programming-text',
  [BlogCategory.MANAGEMENT]: 'bg-category-management-background text-category-management-text',
  [BlogCategory.PHILOSOPHY]: 'bg-category-ideas-background text-category-ideas-text',
};

const blogCategoryIcons: Record<BlogCategory, IconComponent> = {
  [BlogCategory.FRONTEND]: FrontendIcon,
  [BlogCategory.BACKEND]: BackendIcon,
  [BlogCategory.FULL_STACK]: FullStackIcon,
  [BlogCategory.MANAGEMENT]: ManagementIcon,
  [BlogCategory.PHILOSOPHY]: PhilosophyIcon,
};

const blogCategoryIconStyles: Record<BlogCategory, string> = {
  [BlogCategory.FRONTEND]: 'fill-category-frontend-text',
  [BlogCategory.BACKEND]: 'stroke-category-backend-text',
  [BlogCategory.FULL_STACK]: 'fill-category-programming-text',
  [BlogCategory.MANAGEMENT]: 'fill-category-management-text',
  [BlogCategory.PHILOSOPHY]: 'fill-category-ideas-text',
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
