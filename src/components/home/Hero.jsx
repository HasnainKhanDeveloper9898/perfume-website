"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const slides = [
  {
    image: "/image/hero/slider-1.jpg",
    eyebrow: "The House of Stygian",
    title: "The Essence of Darkness",
    description:
      "A refined fragrance crafted for those who leave a lasting impression.",
  },
  {
    image: "/image/hero/slider-2.jpg",
    eyebrow: "Stygian Collection",
    title: "Wear Your Presence",
    description:
      "Discover an unforgettable composition of depth, elegance and character.",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section
      id="home"
      className="relative h-140 w-full overflow-hidden bg-black sm:h-150 lg:h-155"
    >
      {/* Background Image */}
      <div
        key={currentSlide}
        className="absolute inset-0 animate-[heroZoom_6s_ease-out]"
      >
        <img
          src={slide.image}
          alt={slide.title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Gradient */}
      <div className="absolute inset-0 bg-linear-to-r from-black/75 via-black/30 to-black/20" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 sm:px-10 lg:px-12">
        <div
          key={`content-${currentSlide}`}
          className="max-w-xl animate-[heroContent_1s_ease-out]"
        >
          <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.45em] text-[#c8a96a] sm:text-xs">
            {slide.eyebrow}
          </p>

          <h1 className="font-(--font-cormorant) text-5xl leading-[0.95] text-white sm:text-7xl lg:text-8xl">
            {slide.title}
          </h1>

          <p className="mt-6 max-w-md text-sm leading-7 text-white/70 sm:text-base">
            {slide.description}
          </p>

          <a
            href="#collection"
            className="group mt-8 inline-flex items-center gap-4 border border-white/40 px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-white transition-all duration-500 hover:border-[#c8a96a] hover:bg-[#c8a96a] hover:text-black"
          >
            Discover Collection
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-0.5 transition-all duration-500 ${
              currentSlide === index
                ? "w-12 bg-[#c8a96a]"
                : "w-6 bg-white/40 hover:bg-white"
            }`}
          />
        ))}
      </div>

      {/* Slide Number */}
      <div className="absolute bottom-9 right-6 z-20 hidden text-xs tracking-[0.2em] text-white/60 sm:block">
        0{currentSlide + 1} / 0{slides.length}
      </div>
    </section>
  );
}
