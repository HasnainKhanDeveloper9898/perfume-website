"use client";

import { ArrowRight } from "lucide-react";

const bundles = [
  {
    id: 1,
    name: "Stygian Duo",
    category: "For Him",
    price: "Rs. 8,499",
    rating: "4.9",
    reviews: "86",
    image: "/image/bundles/bundles-1.jpg",
    hoverImage: "/image/bundles/bundles-3.jpg",
  },
  {
    id: 2,
    name: "Stygian Essence",
    category: "For Her",
    price: "Rs. 8,499",
    rating: "4.9",
    reviews: "74",
    image: "/image/bundles/bundles-2.jpg",
    hoverImage: "/image/bundles/bundles-4.jpg",
  },
];

export default function Bundles() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      {/* HEADING */}
      <div className="mx-auto mb-12 max-w-7xl text-center">
        <h2 className="font-[var(--font-cormorant)] text-4xl text-black sm:text-5xl lg:text-6xl">
          Bundles
        </h2>
      </div>

      {/* TWO CARDS */}
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-15 md:grid-cols-2">
        {bundles.map((bundle) => (
          <article key={bundle.id} className="group">
            {/* IMAGE */}
            <div className="relative aspect-[1.05] overflow-hidden bg-[#f5f5f5]">
              {/* NORMAL IMAGE */}
              <img
                src={bundle.image}
                alt={bundle.name}
                className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-0"
              />

              {/* HOVER IMAGE */}
              <img
                src={bundle.hoverImage}
                alt={`${bundle.name} alternate view`}
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
              />

              {/* VIEW BUNDLE */}
              <button className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 translate-y-4 bg-white px-7 py-3 text-[9px] uppercase tracking-[0.22em] text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                View Bundle
              </button>
            </div>

            {/* INFO */}
            <div className="pt-5 text-center">
              {/* CATEGORY */}
              <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-black/45">
                {bundle.category}
              </p>

              {/* NAME */}
              <h3 className="font-[var(--font-cormorant)] text-2xl text-black">
                {bundle.name}
              </h3>

              {/* RATING */}
              <div className="mt-3 flex items-center justify-center gap-2">
                <span className="text-[11px] tracking-[2px] text-yellow-500">
                  ★★★★★
                </span>

                <span className="text-[10px] text-black/45">
                  {bundle.rating} ({bundle.reviews})
                </span>
              </div>

              {/* PRICE */}
              <p className="mt-2 text-xs text-black/60">{bundle.price}</p>
            </div>
          </article>
        ))}
      </div>

      {/* VIEW ALL */}
      <div className="mt-12 flex justify-center">
        <a
          href="#collection"
          className="group flex items-center gap-3 border-b border-black/25 pb-2 text-[9px] uppercase tracking-[0.25em] text-black"
        >
          Shop All Bundles
          <ArrowRight
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>
    </section>
  );
}
