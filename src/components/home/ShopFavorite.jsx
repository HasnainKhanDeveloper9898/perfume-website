"use client";

import { Star } from "lucide-react";
import { useEffect, useState } from "react";

export default function ShopFavorite() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFavoriteProduct() {
      try {
        const response = await fetch("/api/products");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        // First product ko favorite product bana rahe hain
        if (Array.isArray(data) && data.length > 0) {
          setProduct(data[0]);
        }
      } catch (error) {
        console.error("Shop Favorite products error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadFavoriteProduct();
  }, []);

  return (
    <section className="bg-white px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
      {/* SECTION HEADING */}
      <div className="mb-12 text-center sm:mb-14">
        <h2 className="font-[var(--font-manrope)] text-[22px] font-medium uppercase tracking-[0.18em] text-black sm:text-[26px]">
          Shop Your Favorite
        </h2>
      </div>

      {/* MAIN CONTENT */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-16">
        {/* LEFT — BANNER */}
        <div className="relative mx-auto w-full max-w-[550px]">
          <img
            src="/image/favorite/favorite-banner.jpg"
            alt="Stygian Collection"
            className="block h-auto w-full object-cover"
          />
        </div>

        {/* RIGHT — PRODUCT */}
        <div className="flex flex-col items-center justify-center text-center">
          {loading ? (
            <div className="py-20">
              <p className="text-xs uppercase tracking-[0.2em] text-black/40">
                Loading...
              </p>
            </div>
          ) : !product ? (
            <div className="py-20">
              <p className="text-xs uppercase tracking-[0.2em] text-black/40">
                No product available
              </p>
            </div>
          ) : (
            <>
              {/* SALE BADGE */}
              <div className="mb-3 bg-[#575344] px-3 py-1">
                <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-white">
                  Featured
                </span>
              </div>

              {/* PRODUCT IMAGE */}
              <div className="group relative w-full max-w-[300px]">
                <div className="relative h-[300px] w-full sm:h-[340px]">
                  {/* NORMAL IMAGE */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 h-full w-full object-contain transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-0"
                  />

                  {/* HOVER IMAGE */}
                  <img
                    src={product.hoverImage || product.image}
                    alt={`${product.name} alternate view`}
                    className="absolute inset-0 h-full w-full object-contain opacity-0 transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                </div>
              </div>

              {/* PRODUCT NAME */}
              <h3 className="mt-3 text-sm font-semibold tracking-wide text-black">
                {product.name}
              </h3>

              {/* CATEGORY */}
              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-black/40">
                {product.category}
              </p>

              {/* RATING */}
              <div className="mt-3 flex items-center justify-center gap-2">
                <div className="flex gap-[2px]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={11}
                      fill="currentColor"
                      strokeWidth={0}
                    />
                  ))}
                </div>

                <span className="text-[10px] text-black/45">5.0</span>
              </div>

              {/* PRICE */}
              <div className="mt-2">
                <span className="text-sm text-black">
                  Rs. {product.price.toLocaleString()}
                </span>
              </div>

              {/* STOCK */}
              <p
                className={`mt-2 text-[9px] uppercase tracking-[0.18em] ${
                  product.stock > 0 ? "text-black/40" : "text-red-500"
                }`}
              >
                {product.stock > 0
                  ? `${product.stock} in stock`
                  : "Out of stock"}
              </p>
            </>
          )}
        </div>
      </div>

      <hr className="mt-10 border-black/10" />
    </section>
  );
}
