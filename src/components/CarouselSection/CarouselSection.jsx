'use client';

import React, { useRef, useEffect } from 'react';
import './CarouselSection.css';
import { IconChevronLeft, IconChevronRight } from '@/components/Icons';
import { HOME_CAROUSEL_SLIDES, getImageUrl } from '@/data/siteData';

export default function CarouselSection() {
  const trackRef = useRef(null);

  const scroll = (direction) => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const slide = track.querySelector('.slide');
    if (!slide) return;

    const slideWidth = slide.offsetWidth + 22;
    if (direction === 'right') {
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: slideWidth, behavior: 'smooth' });
      }
    } else {
      if (track.scrollLeft <= 10) {
        track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: -slideWidth, behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      scroll('right');
    }, 5500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="sec">
      <div className="w">
        <div className="head c">
          <span className="eyebrow">A closer look</span>
          <h2>Healthcare that feels like home</h2>
        </div>

        <div className="car">
          <button
            type="button"
            onClick={() => scroll('left')}
            className="cb l"
            aria-label="Previous slide"
          >
            <IconChevronLeft />
          </button>

          <div ref={trackRef} className="track">
            {HOME_CAROUSEL_SLIDES.map((slide, index) => (
              <div key={index} className="slide">
                <div className="ph r43">
                  <img
                    src={getImageUrl(slide.key, 700)}
                    alt={slide.title}
                    loading="lazy"
                  />
                </div>
                <h3>{slide.title}</h3>
                <p>{slide.desc}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scroll('right')}
            className="cb r"
            aria-label="Next slide"
          >
            <IconChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
