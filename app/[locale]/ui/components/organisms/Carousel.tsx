'use client';

import styles from '@/app/[locale]/ui/styles/Carousel.module.css';
import useEmblaCarousel from 'embla-carousel-react';
import { ReactNode } from 'react';

interface CarouselProps {
  slides: ReactNode[];
}

export default function Carousel(props: CarouselProps) {
  const { slides } = props;

  const [ref] = useEmblaCarousel({
    // loop: true,
    dragFree: true,
  });

  return (
    <div className={`${styles.embla} ${styles.embla__viewport}`} ref={ref}>
      <div className={styles.embla__container}>
        {slides.map((Slide, index) => (
          // TODO: fix index
          <div className={styles.embla__slide} key={index}>
            {Slide}
          </div>
        ))}
      </div>
    </div>
  );
}
