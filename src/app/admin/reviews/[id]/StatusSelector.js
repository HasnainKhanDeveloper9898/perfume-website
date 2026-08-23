"use client";

import { useState } from "react";

const statuses = ["Pending", "Approved", "Hidden"];

export default function StatusSelector({ reviewId, currentStatus }) {
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);

  async function handleChange(event) {
    const newStatus = event.target.value;

    setStatus(newStatus);
    setLoading(true);

    try {
      const response = await fetch(`/api/reviews/${reviewId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: newStatus,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update status");
      }
    } catch (error) {
      console.error(error);

      setStatus(currentStatus);

      alert("Failed to update review status.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-4">
      <select
        value={status}
        onChange={handleChange}
        disabled={loading}
        className="border border-black/10 bg-white px-4 py-3 text-[10px] uppercase tracking-[0.15em] outline-none"
      >
        {statuses.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      {loading && (
        <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-black/40">
          Updating...
        </p>
      )}
    </div>
  );
}
