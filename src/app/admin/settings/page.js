"use client";

import { useEffect, useState } from "react";

export default function SettingsPage() {
  const [form, setForm] = useState({
    storeName: "",
    storeEmail: "",
    contactNumber: "",
    currency: "PKR",
    description: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadSettings() {
      try {
        const response = await fetch("/api/settings");

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to load settings");
        }

        setForm({
          storeName: data.storeName || "",
          storeEmail: data.storeEmail || "",
          contactNumber: data.contactNumber || "",
          currency: data.currency || "PKR",
          description: data.description || "",
        });
      } catch (error) {
        console.error(error);
        setMessage("Failed to load settings.");
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to save settings");
      }

      setMessage("Settings saved successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to save settings.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#f7f7f5]">
        <div className="px-8 py-12">
          <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
            Loading settings...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <header className="flex min-h-20 items-center justify-between border-b border-black/10 bg-white px-8">
        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Stygian Administration
          </p>

          <h1 className="mt-1 text-lg font-medium text-black">Settings</h1>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
        <div className="mb-10">
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Store Configuration
          </p>

          <h2 className="mt-3 font-[var(--font-cormorant)] text-4xl text-black sm:text-5xl">
            Settings
          </h2>

          <p className="mt-2 text-xs text-black/45">
            Manage your store information from one place.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-black/10 bg-white p-7 sm:p-10"
        >
          <div className="grid gap-7">
            <div>
              <label className="text-[9px] uppercase tracking-[0.2em] text-black/40">
                Store Name
              </label>

              <input
                type="text"
                name="storeName"
                value={form.storeName}
                onChange={handleChange}
                placeholder="Stygian"
                className="mt-3 w-full border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40"
              />
            </div>

            <div>
              <label className="text-[9px] uppercase tracking-[0.2em] text-black/40">
                Store Email
              </label>

              <input
                type="email"
                name="storeEmail"
                value={form.storeEmail}
                onChange={handleChange}
                placeholder="contact@stygian.com"
                className="mt-3 w-full border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40"
              />
            </div>

            <div>
              <label className="text-[9px] uppercase tracking-[0.2em] text-black/40">
                Contact Number
              </label>

              <input
                type="text"
                name="contactNumber"
                value={form.contactNumber}
                onChange={handleChange}
                placeholder="+92 300 1234567"
                className="mt-3 w-full border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40"
              />
            </div>

            <div>
              <label className="text-[9px] uppercase tracking-[0.2em] text-black/40">
                Currency
              </label>

              <select
                name="currency"
                value={form.currency}
                onChange={handleChange}
                className="mt-3 w-full border border-black/10 bg-white px-4 py-3 text-sm outline-none"
              >
                <option value="PKR">PKR</option>
                <option value="USD">USD</option>
                <option value="GBP">GBP</option>
                <option value="EUR">EUR</option>
              </select>
            </div>

            <div>
              <label className="text-[9px] uppercase tracking-[0.2em] text-black/40">
                Store Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={5}
                placeholder="Premium fragrances..."
                className="mt-3 w-full resize-none border border-black/10 bg-white px-4 py-3 text-sm outline-none transition focus:border-black/40"
              />
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-7">
            <p className="text-[10px] text-black/50">{message}</p>

            <button
              type="submit"
              disabled={saving}
              className="bg-black px-7 py-3 text-[9px] uppercase tracking-[0.2em] text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Settings"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
