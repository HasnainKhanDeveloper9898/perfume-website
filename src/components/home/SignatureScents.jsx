"use client";

import { Star, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function SignatureScents() {
  const [scents, setScents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch("/api/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setScents(data);
      } catch (error) {
        console.error("Signature Scents products error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      {/* HEADER */}
      <div className="mx-auto mb-12 max-w-7xl">
        <div className="flex items-end justify-between gap-6">
          <div className="mx-auto mb-12 max-w-7xl text-center">
            <h2 className="font-[var(--font-cormorant)] text-4xl text-black sm:text-5xl lg:text-6xl">
              Signature Scents
            </h2>
          </div>

          <a
            href="#collection"
            className="group hidden items-center gap-3 border-b border-black/25 pb-2 text-[9px] uppercase tracking-[0.25em] text-black sm:flex"
          >
            Explore Collection
            <ArrowRight
              size={14}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="mx-auto max-w-7xl py-16 text-center">
          <p className="text-[10px] uppercase tracking-[0.25em] text-black/40">
            Loading fragrances...
          </p>
        </div>
      )}

      {/* PRODUCTS */}
      {!loading && scents.length === 0 && (
        <div className="mx-auto max-w-7xl py-16 text-center">
          <p className="text-[10px] uppercase tracking-[0.25em] text-black/40">
            No fragrances available.
          </p>
        </div>
      )}

      {!loading && scents.length > 0 && (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {scents.slice(0, 4).map((scent) => (
            <article key={scent.id} className="group">
              {/* IMAGE */}
              <div className="relative aspect-[0.82] overflow-hidden bg-[#f5f5f5]">
                {/* MAIN IMAGE */}
                <img
                  src={scent.image}
                  alt={scent.name}
                  className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-0"
                />

                {/* HOVER IMAGE */}
                {scent.hoverImage && (
                  <img
                    src={scent.hoverImage}
                    alt={`${scent.name} alternate view`}
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                )}

                {/* BADGE */}
                <span className="absolute left-4 top-4 z-10 bg-white px-3 py-1.5 text-[8px] uppercase tracking-[0.2em] text-black">
                  {scent.category}
                </span>

                {/* QUICK VIEW */}
                <button className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 translate-y-4 whitespace-nowrap bg-white px-6 py-3 text-[9px] uppercase tracking-[0.2em] text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  View Product
                </button>
              </div>

              {/* INFO */}
              <div className="pt-5">
                <div className="flex items-center justify-between">
                  <p className="text-[9px] uppercase tracking-[0.22em] text-black/45">
                    {scent.category}
                  </p>

                  <div className="flex items-center gap-1">
                    <Star size={11} fill="currentColor" strokeWidth={0} />

                    <span className="text-[10px] text-black/70">5.0</span>

                    <span className="text-[9px] text-black/35">(New)</span>
                  </div>
                </div>

                <div className="mt-2 flex items-start justify-between gap-3">
                  <h3 className="font-[var(--font-cormorant)] text-2xl text-black">
                    {scent.name}
                  </h3>

                  <p className="pt-1 text-xs text-black/65">
                    Rs. {Number(scent.price).toLocaleString()}
                  </p>
                </div>

                {/* DESCRIPTION */}
                <p className="mt-3 line-clamp-2 text-[11px] leading-5 text-black/50">
                  {scent.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* MOBILE VIEW ALL */}
      <div className="mt-12 flex justify-center sm:hidden">
        <a
          href="#collection"
          className="inline-flex items-center gap-3 border-b border-black/30 pb-2 text-[9px] uppercase tracking-[0.25em]"
        >
          Explore Collection
          <ArrowRight size={14} />
        </a>
      </div>

      {/* VIDEO SECTION */}
      <div className="mx-auto mt-24 max-w-7xl">
        <div className="relative aspect-video overflow-hidden bg-black">
          <video
            className="h-full w-full object-contain"
            autoPlay
            muted
            loop
            playsInline
            controls={false}
          >
            <source src="/image/videos/Stygian.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
