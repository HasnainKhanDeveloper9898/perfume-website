"use client";

import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function ShopAll() {
  const sliderRef = useRef(null);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/api/products");

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to load products");
        }

        setProducts(data);
      } catch (error) {
        console.error("Shop All products error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const scrollProducts = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction === "left" ? -420 : 420,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="collection"
      className="bg-white px-5 py-16 sm:px-8 lg:px-10 lg:py-24"
    >
      {/* SECTION HEADER */}
      <div className="mx-auto mb-8 max-w-7xl">
        <div className="flex items-end justify-between">
          <div className="mx-auto mb-12 max-w-7xl text-center">
            <h2 className="font-[var(--font-cormorant)] text-4xl text-black sm:text-5xl lg:text-6xl">
              Shop All
            </h2>
          </div>

          {/* ARROWS */}
          <div className="hidden gap-2 sm:flex">
            <button
              onClick={() => scrollProducts("left")}
              className="flex h-10 w-10 items-center justify-center border border-black/15 transition-all duration-300 hover:bg-black hover:text-white"
              aria-label="Previous products"
            >
              <ChevronLeft size={17} strokeWidth={1.5} />
            </button>

            <button
              onClick={() => scrollProducts("right")}
              className="flex h-10 w-10 items-center justify-center border border-black/15 transition-all duration-300 hover:bg-black hover:text-white"
              aria-label="Next products"
            >
              <ChevronRight size={17} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* PRODUCT CAROUSEL */}
      <div
        ref={sliderRef}
        className="mx-auto flex max-w-7xl gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {loading ? (
          <div className="flex w-full items-center justify-center py-16">
            <p className="text-[10px] uppercase tracking-[0.25em] text-black/40">
              Loading Collection...
            </p>
          </div>
        ) : products.length === 0 ? (
          <div className="flex w-full items-center justify-center py-16">
            <p className="text-[10px] uppercase tracking-[0.25em] text-black/40">
              No Products Available
            </p>
          </div>
        ) : (
          products.map((product) => (
            <article
              key={product.id}
              className="group w-[72vw] flex-none sm:w-[38vw] lg:w-[24%]"
            >
              {/* PRODUCT IMAGE */}
              <div className="relative aspect-[0.82] overflow-hidden bg-[#f5f5f5]">
                {/* ORIGINAL IMAGE */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-0"
                />

                {/* HOVER IMAGE */}
                {product.hoverImage && (
                  <img
                    src={product.hoverImage}
                    alt={`${product.name} alternate view`}
                    className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                )}

                {/* BADGE */}
                {product.badge && (
                  <span className="absolute left-4 top-4 z-10 bg-white px-3 py-1.5 text-[9px] uppercase tracking-[0.18em] text-black">
                    {product.badge}
                  </span>
                )}

                {/* VIEW PRODUCT */}
                <button className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 translate-y-3 whitespace-nowrap bg-white px-6 py-3 text-[9px] font-medium uppercase tracking-[0.2em] text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  View Product
                </button>
              </div>

              {/* PRODUCT INFO */}
              <div className="pt-4">
                <div className="flex items-center justify-between">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-black/45">
                    {product.category}
                  </p>

                  <p className="text-[9px] uppercase tracking-[0.15em] text-black/40">
                    50ML
                  </p>
                </div>

                <div className="mt-1 flex items-start justify-between gap-3">
                  <h3 className="font-[var(--font-cormorant)] text-xl text-black sm:text-2xl">
                    {product.name}
                  </h3>

                  <p className="pt-1 text-xs text-black/65">
                    Rs. {Number(product.price).toLocaleString()}
                  </p>
                </div>
              </div>
            </article>
          ))
        )}
      </div>

      {/* VIEW ALL */}
      <div className="mx-auto mt-8 flex max-w-7xl justify-end">
        <a
          href="/products"
          className="group inline-flex items-center gap-3 border-b border-black/25 pb-2 text-[9px] uppercase tracking-[0.25em] text-black transition-all duration-300 hover:border-black"
        >
          View All
          <ArrowRight
            size={14}
            strokeWidth={1.5}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>

      {/* LARGE IMAGE / LIFESTYLE BANNER */}
      <div className="mx-auto mt-16 max-w-7xl">
        <div className="group relative aspect-16/7 overflow-hidden bg-[#f4f4f4]">
          <img
            src="/image/banners/shop-all-banner.jpg"
            alt="Stygian fragrance collection"
            className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/10 transition-all duration-500 group-hover:bg-black/20" />

          {/* BANNER CONTENT */}
          <div className="absolute inset-0 flex items-center justify-center px-5 text-center">
            <div className="text-white">
              <p className="mb-3 text-[9px] uppercase tracking-[0.4em]">
                The Stygian Collection
              </p>

              <h3 className="font-[var(--font-cormorant)] text-4xl sm:text-5xl lg:text-6xl">
                Find Your Signature
              </h3>

              <a
                href="#collection"
                className="mt-6 inline-flex items-center gap-3 border border-white px-6 py-3 text-[9px] uppercase tracking-[0.25em] transition-all duration-300 hover:bg-white hover:text-black"
              >
                Shop Now
                <ArrowRight size={14} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
