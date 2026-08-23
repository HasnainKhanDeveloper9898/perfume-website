"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Stygian Noir",
    image: "/image/customers/product-1.jpg",
    review:
      "A beautiful fragrance with an elegant and long-lasting scent. Absolutely loved it.",
    customer: "Ayesha",
    rating: 5,
  },
  {
    id: 2,
    name: "Stygian Essence",
    image: "/image/customers/product-2.jpg",
    review:
      "The fragrance feels premium and unique. It has quickly become one of my favorites.",
    customer: "Hamza",
    rating: 5,
  },
  {
    id: 3,
    name: "Stygian Bloom",
    image: "/image/customers/product-3.jpg",
    review:
      "Elegant, beautiful and memorable. The quality is exactly what I was looking for.",
    customer: "Maham",
    rating: 5,
  },
  {
    id: 4,
    name: "Stygian Essence",
    image: "/image/customers/product-4.jpg",
    review:
      "The fragrance feels premium and unique. It has quickly become one of my favorites.",
    customer: "Hasnain",
    rating: 4,
  },
];

export default function CustomerReviews() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const review = reviews[current];

  return (
    <section className="bg-white">
      {/* CUSTOMER REVIEWS */}
      <div className="px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        {/* HEADING */}
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-3 text-[9px] uppercase tracking-[0.4em] text-black/40">
            Customer Love
          </p>

          <h2 className="font-[var(--font-cormorant)] text-4xl text-black sm:text-5xl lg:text-6xl">
            What Our Customers Say
          </h2>
        </div>

        {/* REVIEW */}
        <div className="mx-auto mt-14 max-w-4xl">
          <div
            key={review.id}
            className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16"
          >
            {/* PRODUCT IMAGE */}
            <div className="flex justify-center">
              <div className="relative h-[360px] w-full max-w-[360px] overflow-hidden bg-[#f7f7f7]">
                <img
                  src={review.image}
                  alt={review.name}
                  className="h-full w-full object-contain transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* REVIEW CONTENT */}
            <div className="text-center md:text-left">
              {/* STARS */}
              <div className="mb-5 flex justify-center gap-1 md:justify-start">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={13}
                    fill="currentColor"
                    strokeWidth={0}
                  />
                ))}
              </div>

              {/* REVIEW TEXT */}
              <p className="font-[var(--font-cormorant)] text-2xl leading-relaxed text-black sm:text-3xl">
                “{review.review}”
              </p>

              {/* PRODUCT */}
              <h3 className="mt-7 text-sm font-medium uppercase tracking-[0.15em] text-black">
                {review.name}
              </h3>

              {/* CUSTOMER */}
              <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-black/40">
                — {review.customer}, Verified Customer
              </p>

              {/* SLIDER DOTS */}
              <div className="mt-8 flex justify-center gap-2 md:justify-start">
                {reviews.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrent(index)}
                    aria-label={`Show review ${index + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      current === index ? "w-7 bg-black" : "w-1.5 bg-black/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CUSTOMER BANNER */}
      <div className="w-full overflow-hidden">
        <img
          src="/image/customers/customer-banner.jpg"
          alt="Stygian customer experience"
          className="block h-[220px] w-full object-cover object-center sm:h-[280px] lg:h-[340px]"
        />
      </div>
    </section>
  );
}
