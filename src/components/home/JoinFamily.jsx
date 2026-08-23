"use client";

import { useState } from "react";

export default function JoinFamily() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setMessage("Please enter your e-mail.");
      return;
    }

    if (!cleanEmail.includes("@")) {
      setMessage("Please enter a valid e-mail.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await fetch("/api/subscribers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: cleanEmail,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Something went wrong.");
        return;
      }

      setMessage("Welcome to the Stygian family.");
      setEmail("");
    } catch (error) {
      console.error("SUBSCRIBE ERROR:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="border-t border-black/10 bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-[72px]">
      <div className="mx-auto max-w-4xl text-center">
        {/* HEADING */}
        <h2 className="text-[25px] font-medium uppercase tracking-[0.22em] text-black sm:text-[30px]">
          Join the Stygian Family
        </h2>

        {/* DESCRIPTION */}
        <p className="mt-6 text-[13px] leading-6 text-black/80 sm:text-sm">
          Early access, offers, and scent stories - just for our insiders
        </p>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-9 flex w-full max-w-[560px] flex-col gap-4 sm:flex-row sm:gap-4"
        >
          {/* EMAIL */}
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage("");
            }}
            placeholder="E-mail"
            aria-label="E-mail"
            disabled={loading}
            className="h-[46px] flex-1 border border-black/15 bg-white px-4 text-sm text-black outline-none transition-all duration-300 placeholder:text-black/50 focus:border-black disabled:cursor-not-allowed disabled:bg-black/5"
          />

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="h-[46px] min-w-[210px] bg-[#5d5749] px-8 text-[10px] font-medium uppercase tracking-[0.25em] text-white transition-all duration-500 hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "JOINING..." : "I'M IN"}
          </button>
        </form>

        {/* MESSAGE */}
        <div
          className={`mt-4 min-h-[16px] text-[9px] uppercase tracking-[0.15em] transition-opacity duration-300 ${
            message ? "opacity-100" : "opacity-0"
          }`}
        >
          {message}
        </div>
      </div>
    </section>
  );
}
