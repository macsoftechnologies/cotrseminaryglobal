import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const SLIDES = [
  {
    id: 'slide-1',
    backgroundImage: '/assets/images/COTR-Seminary--scaled.jpeg',
    content: (
      <div className="hero-slide-content">
        <h1
          className="hero-title"
          style={{
            fontSize: '3.2rem',
            fontWeight: 800,
            lineHeight: 1.15,
            color: '#2bc3ff',
            marginBottom: '15px',
            textShadow: '0 2px 10px rgba(0,0,0,0.5)',
          }}
        >
          APPLY NOW FOR 2027 AT <br />
          <span style={{ color: '#2bc3ff' }}>COTR GO</span>
        </h1>
        <div
          className="hero-badge-degrees"
          style={{
            fontFamily: "'Inria Serif', serif",
            fontSize: '2.3rem',
            fontWeight: 700,
            color: '#0ff9d2',
            marginBottom: '25px',
          }}
        >
          | M. A | M. Div | D. Min
        </div>
        <div className="hero-actions">
          <Link
            to="/apply-online"
            className="btn"
            style={{
              backgroundColor: '#007aff',
              color: '#ffffff',
              padding: '14px 34px',
              fontWeight: 700,
              borderRadius: '4px',
              boxShadow: '0 6px 18px rgba(0,122,255,0.4)',
              textTransform: 'uppercase',
              fontSize: '15px',
              letterSpacing: '0.5px',
            }}
          >
            APPLY NOW
          </Link>
        </div>
      </div>
    ),
  },
  {
    id: 'slide-2',
    backgroundImage: '/assets/images/IMG_1694-scaled.jpg',
    content: (
      <div className="hero-slide-content">
        <h2
          className="hero-title"
          style={{
            fontSize: '3.2rem',
            fontWeight: 800,
            lineHeight: 1.15,
            color: '#ffffff',
            marginBottom: '20px',
          }}
        >
          Ready with the Word.
          <br />
          Depend on the Spirit.
        </h2>
        <div className="hero-actions">
          <Link
            to="/courses-go"
            className="btn"
            style={{
              backgroundColor: '#192f59',
              color: '#ffffff',
              padding: '14px 34px',
              fontWeight: 700,
              borderRadius: '4px',
              textTransform: 'uppercase',
              fontSize: '15px',
            }}
          >
            Explore Our Programs
          </Link>
        </div>
      </div>
    ),
  },
  {
    id: 'slide-3',
    backgroundImage: '/assets/images/IMG_6059-scaled.jpg',
    content: null,
  },
  {
    id: 'slide-4',
    backgroundImage: '/assets/images/Jameson-and-Johnson-Titus.jpg',
    content: null,
  },
  {
    id: 'slide-5',
    backgroundImage: '/assets/images/IMG_5871-1-scaled.jpg',
    content: null,
  },
];

const SLIDE_DURATION = 6000;

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);

  const goToSlide = useCallback((index) => {
    setCurrentIndex((index + SLIDES.length) % SLIDES.length);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused || SLIDES.length <= 1) return undefined;
    const interval = setInterval(nextSlide, SLIDE_DURATION);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide, currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [prevSlide, nextSlide]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    if (touchStartX.current - touchEndX > 50) {
      nextSlide();
    } else if (touchEndX - touchStartX.current > 50) {
      prevSlide();
    }
  };

  return (
    <section
      className="hero-slider-wrap"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-slider">
        {SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`hero-slide${idx === currentIndex ? ' active' : ''}`}
            style={{ backgroundImage: `url('${slide.backgroundImage}')` }}
          >
            <div className="hero-slide-overlay"></div>
            <div className="container" style={{ position: 'relative', zIndex: 5 }}>
              {slide.content}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows & Dots */}
      <button
        type="button"
        className="slider-arrow slider-prev"
        id="sliderPrev"
        aria-label="Previous Slide"
        onClick={prevSlide}
      >
        <i className="fa-solid fa-chevron-left"></i>
      </button>
      <button
        type="button"
        className="slider-arrow slider-next"
        id="sliderNext"
        aria-label="Next Slide"
        onClick={nextSlide}
      >
        <i className="fa-solid fa-chevron-right"></i>
      </button>
      <div className="slider-dots" id="sliderDots">
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            className={`slider-dot${idx === currentIndex ? ' active' : ''}`}
            aria-label={`Slide ${idx + 1}`}
            onClick={() => goToSlide(idx)}
          />
        ))}
      </div>
    </section>
  );
}
