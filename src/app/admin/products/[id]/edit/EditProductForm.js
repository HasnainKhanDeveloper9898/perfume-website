"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EditProductForm({ product }) {
  const router = useRouter();

  const [form, setForm] = useState({
    name: product.name,
    price: product.price,
    category: product.category,
    description: product.description,
    image: product.image,
    hoverImage: product.hoverImage || "",
    stock: product.stock,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`/api/products/${product.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          stock: Number(form.stock),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update product.");
      }

      setMessage("Product updated successfully!");

      setTimeout(() => {
        router.push("/admin/products");
      }, 800);
    } catch (error) {
      console.error("UPDATE ERROR:", error);
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      {/* HEADER */}
      <header className="flex h-20 items-center justify-between border-b border-black/10 bg-white px-8">
        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Management
          </p>

          <h1 className="mt-1 text-lg font-medium text-black">Edit Product</h1>
        </div>

        <button
          onClick={() => router.push("/admin/products")}
          className="border border-black/15 px-5 py-3 text-[9px] uppercase tracking-[0.2em] text-black transition hover:bg-black hover:text-white"
        >
          Back
        </button>
      </header>

      {/* FORM */}
      <section className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-10">
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Stygian Collection
          </p>

          <h2 className="mt-3 font-[var(--font-cormorant)] text-4xl text-black">
            Edit {product.name}
          </h2>

          <p className="mt-2 text-xs text-black/45">
            Update your product information.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-black/10 bg-white p-6 sm:p-8"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            {/* NAME */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-black/50">
                Product Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full border border-black/15 px-4 py-3 text-sm outline-none transition focus:border-black"
              />
            </div>

            {/* PRICE */}
            <div>
              <label className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-black/50">
                Price
              </label>

              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                min="0"
                required
                className="w-full border border-black/15 px-4 py-3 text-sm outline-none transition focus:border-black"
              />
            </div>

            {/* CATEGORY */}
            <div>
              <label className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-black/50">
                Category
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="w-full border border-black/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-black"
              >
                <option value="">Select category</option>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Unisex">Unisex</option>
              </select>
            </div>

            {/* DESCRIPTION */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-black/50">
                Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="5"
                required
                className="w-full resize-none border border-black/15 px-4 py-3 text-sm outline-none transition focus:border-black"
              />
            </div>

            {/* MAIN IMAGE */}
            <div>
              <label className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-black/50">
                Main Image Path
              </label>

              <input
                type="text"
                name="image"
                value={form.image}
                onChange={handleChange}
                required
                className="w-full border border-black/15 px-4 py-3 text-sm outline-none transition focus:border-black"
              />
            </div>

            {/* HOVER IMAGE */}
            <div>
              <label className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-black/50">
                Hover Image Path
              </label>

              <input
                type="text"
                name="hoverImage"
                value={form.hoverImage}
                onChange={handleChange}
                className="w-full border border-black/15 px-4 py-3 text-sm outline-none transition focus:border-black"
              />
            </div>

            {/* STOCK */}
            <div>
              <label className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-black/50">
                Stock
              </label>

              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={handleChange}
                min="0"
                required
                className="w-full border border-black/15 px-4 py-3 text-sm outline-none transition focus:border-black"
              />
            </div>
          </div>

          {/* MESSAGE */}
          {message && (
            <p className="mt-6 border border-black/10 bg-[#f7f7f5] px-4 py-3 text-xs text-black/60">
              {message}
            </p>
          )}

          {/* BUTTON */}
          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="bg-black px-8 py-4 text-[9px] uppercase tracking-[0.25em] text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Updating..." : "Update Product"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
