import Image from 'next/image';
import { BlogCategory } from '@/shared/interfaces/blog.interfaces';
import BlogCategoryChip from '../molecules/BlogCategoryChip';
import BlogTimeInfo from '../molecules/BlogTimeInfo';
import Link from 'next/link';

interface BlogPost {
  id: string;
  title: string;
  publishedAt: Date;
  category: BlogCategory;
  minutesToRead: number;
  description: string;
  content: string;
  coverImageSrc: string;
}

export type BlogCardProps = Omit<BlogPost, 'content'> & {
  isHighlighted?: boolean;
};

export default function BlogCard(props: BlogCardProps) {
  const { isHighlighted } = props;

  if (isHighlighted) return <HighligtedBlogCard {...props} />;

  return <BaseBlogCard {...props} />;
}

function HighligtedBlogCard(props: Omit<BlogCardProps, 'isHighlighted'>) {
  const { title, category, coverImageSrc, description, publishedAt, minutesToRead, id } = props;
  return (
    <Link className="flex flex-col ga-2" href={`blog/${id}`}>
      <Image src={coverImageSrc} height={247} width={264} alt="" className="rounded-2xl" />
      <BlogCategoryChip category={category} className="absolute bottom-0 left-0" />
      <h3 className="mb-1">{title}</h3>
      <BlogTimeInfo publishedAt={publishedAt} minutesToRead={minutesToRead} />
      <p>{description}</p>
    </Link>
  );
}

function BaseBlogCard(props: Omit<BlogCardProps, 'isHighlighted' | 'description'>) {
  const { title, category, coverImageSrc, publishedAt, minutesToRead, id } = props;
  return (
    <Link href={`blog/${id}`} className="min-w-33 flex flex-col gap-2 w-33 hover:[&_h3]:underline">
      <div className="w-fit relative">
        <Image src={coverImageSrc} height={247} width={264} alt="" className="rounded-2xl" />
        <BlogCategoryChip category={category} className="absolute bottom-0 left-0" />
      </div>
      <h3 className="mb-1 text-primary-100 font-extrabold">{title}</h3>
      <BlogTimeInfo publishedAt={publishedAt} minutesToRead={minutesToRead} />
    </Link>
  );
}
