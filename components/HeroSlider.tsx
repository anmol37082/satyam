"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const slides = [
  {
    src: "/images/homehero1.webp",
    mobileSrc: "/images/homeheromob(1).webp",
    label: "SATYA facility services",
  },
  {
    src: "/images/homehero2.webp",
    mobileSrc: "/images/homeheromob(2).webp",
    label: "Professional facility management",
  },
  {
    src: "/images/homehero3.webp",
    mobileSrc: "/images/homeheromob(3).webp",
    label: "SATYA professional service team",
  },
  {
    src: "/images/homehero4.webp",
    mobileSrc: "/images/homeheromob(4).webp",
    label: "SATYA facility services team",
  },
];

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setActiveSlide((current) => (current + 1) % slides.length),
      5000,
    );
    return () => window.clearInterval(timer);
  }, []);

  const moveSlide = (direction: number) =>
    setActiveSlide(
      (current) => (current + direction + slides.length) % slides.length,
    );

  return (
    <section
      className="hero hero-home"
      aria-label="SATYA services highlights"
      aria-roledescription="carousel"
      onTouchStart={(event) => {
        touchStartX.current = event.touches.item(0)?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current;
        const end = event.changedTouches.item(0)?.clientX;
        touchStartX.current = null;
        if (start !== null && end !== undefined && Math.abs(start - end) > 48)
          moveSlide(start > end ? 1 : -1);
      }}
    >
      <div className="hero-photo" aria-hidden="true">
        {slides.map((slide, index) => (
          <div
            className={`hero-slide${index === activeSlide ? " is-active" : ""}`}
            aria-hidden={index !== activeSlide}
            key={slide.src}
          >
            <picture>
              <source media="(max-width: 700px)" srcSet={slide.mobileSrc} />
              <Image
                src={slide.src}
                alt=""
                fill
                priority={index === 0}
                sizes="100vw"
              />
            </picture>
          </div>
        ))}
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="container hero-content">
        <h1>
          <em>One Team for All</em>
          <br />
          Your Facility Needs.
        </h1>
        <p>
          From housekeeping and office cleaning to security, patient care,
          gardening and manpower services, we help keep your workplace clean,
          safe and well-managed.
        </p>
        <a className="btn btn-lime hero-explore" href="/services">
          Explore our services <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
      <div
        className="hero-slider-controls"
        role="group"
        aria-label="Hero slide controls"
      >
        <button
          className="hero-slider-arrow"
          type="button"
          aria-label="Previous slide"
          onClick={() => moveSlide(-1)}
        >
          <ArrowLeft size={16} />
        </button>
        <div className="hero-pagination">
          {slides.map((slide, index) => (
            <button
              className={`hero-pagination-dot${index === activeSlide ? " is-active" : ""}`}
              type="button"
              aria-label={`Show slide ${index + 1}: ${slide.label}`}
              aria-current={index === activeSlide ? "true" : undefined}
              onClick={() => setActiveSlide(index)}
              key={slide.src}
            />
          ))}
        </div>
        <button
          className="hero-slider-arrow"
          type="button"
          aria-label="Next slide"
          onClick={() => moveSlide(1)}
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
