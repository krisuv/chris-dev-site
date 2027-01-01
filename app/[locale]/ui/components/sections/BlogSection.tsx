import { v4 as uuidv4 } from 'uuid';
import { BlogCategory } from '@/shared/interfaces/blog.interfaces';
import BlogCard, { BlogCardProps } from '../organisms/BlogCard';
import SectionTemplate from '../templates/SectionTemplate';
import TwoToneText from '../atoms/TwoToneText';
import Carousel from '../organisms/Carousel';

const mockBlogCards: BlogCardProps[] = [
  {
    id: uuidv4(),
    category: BlogCategory.FRONTEND,
    title: "What's new in CSS for 2026",
    description: '',
    coverImageSrc: '/blog/stairs.jpg',
    minutesToRead: 15,
    publishedAt: new Date('2026-04-01'),
    isHighlighted: false,
  },
  {
    id: uuidv4(),
    category: BlogCategory.FRONTEND,
    title: 'What are Core Web Vitals by Google?',
    description: '',
    coverImageSrc: '/blog/stairs.jpg',
    minutesToRead: 12,
    publishedAt: new Date('2026-03-22'),
    isHighlighted: false,
  },
  {
    id: uuidv4(),
    category: BlogCategory.PHILOSOPHY,
    title: 'What I would like to improve in the IT industry',
    description: '',
    coverImageSrc: '/blog/stairs.jpg',
    minutesToRead: 8,
    publishedAt: new Date('2026-03-10'),
    isHighlighted: false,
  },
  {
    id: uuidv4(),
    category: BlogCategory.MANAGEMENT,
    title: 'How to improve Your work-life balance these days',
    description: '',
    coverImageSrc: '/blog/stairs.jpg',
    minutesToRead: 10,
    publishedAt: new Date('2026-02-18'),
    isHighlighted: false,
  },
  {
    id: uuidv4(),
    category: BlogCategory.BACKEND,
    title: 'How to increment server resources like a PRO',
    description: '',
    coverImageSrc: '/blog/stairs.jpg',
    minutesToRead: 18,
    publishedAt: new Date('2026-02-05'),
    isHighlighted: false,
  },
  {
    id: uuidv4(),
    category: BlogCategory.FULL_STACK,
    title: 'Deep dive into JavaScript generators',
    description: '',
    coverImageSrc: '/blog/stairs.jpg',
    minutesToRead: 14,
    publishedAt: new Date('2026-01-28'),
    isHighlighted: false,
  },
];

export default function BlogSection() {
  return (
    <SectionTemplate className="mb-30">
      <TwoToneText heading="h2" className="mb-2">
        Check out my blog
      </TwoToneText>
      <Carousel
        slides={mockBlogCards.map((card) => (
          <BlogCard key={card.id} {...card} />
        ))}
      />
    </SectionTemplate>
  );
}
