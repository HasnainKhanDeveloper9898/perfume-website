"use client";

export default function DeleteButton({ productId }) {
  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch("/api/products", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: productId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete product.");
      }

      window.location.reload();
    } catch (error) {
      console.error("DELETE ERROR:", error);
      alert(error.message);
    }
  }

  return (
    <button
      onClick={handleDelete}
      className="text-[9px] uppercase tracking-[0.15em] text-red-400 transition hover:text-red-600"
    >
      Delete
    </button>
  );
}
