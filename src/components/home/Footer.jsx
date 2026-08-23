"use client";

import { useEffect, useState } from "react";

const aboutLinks = ["About Us", "Contact Us", "Look Book", "Blogs"];

const policyLinks = [
  "Terms & Conditions",
  "Privacy Policy",
  "Shipping & Delivery",
  "Exchanges, Returns & Cancellations",
];

const socialLinks = ["Facebook", "Instagram", "YouTube", "TikTok"];

export default function Footer() {
  const [settings, setSettings] = useState({
    storeName: "STYGIAN",
    storeEmail: "",
    contactNumber: "",
  });

  useEffect(() => {
    async function loadSettings() {
      try {
        const response = await fetch("/api/settings");

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to load settings");
        }

        setSettings({
          storeName: data.storeName || "STYGIAN",
          storeEmail: data.storeEmail || "",
          contactNumber: data.contactNumber || "",
        });
      } catch (error) {
        console.error("Footer settings error:", error);
      }
    }

    loadSettings();
  }, []);

  return (
    <footer className="bg-black text-white">
      {/* MAIN FOOTER */}
      <div className="px-6 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-[68px]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 md:grid-cols-3 md:gap-10 lg:gap-20">
          {/* BRAND */}
          <div>
            <h2 className="text-[13px] font-medium uppercase tracking-[0.25em]">
              {settings.storeName}
            </h2>

            <p className="mt-7 max-w-[390px] text-[12px] leading-6 text-white/90">
              Step into the enchanting realm of Stygian, where each scent is a
              testament to the art of fragrance creation.
            </p>

            {/* CONTACT INFORMATION */}
            {(settings.storeEmail || settings.contactNumber) && (
              <div className="mt-7 flex flex-col gap-3">
                {settings.storeEmail && (
                  <a
                    href={`mailto:${settings.storeEmail}`}
                    className="w-fit text-[11px] text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    {settings.storeEmail}
                  </a>
                )}

                {settings.contactNumber && (
                  <a
                    href={`tel:${settings.contactNumber}`}
                    className="w-fit text-[11px] text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    {settings.contactNumber}
                  </a>
                )}
              </div>
            )}
          </div>

          {/* ABOUT */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em]">
              About
            </h3>

            <nav className="mt-7 flex flex-col gap-4">
              {aboutLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="w-fit text-[12px] text-white/90 transition-colors duration-300 hover:text-white"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* WHAT YOU SHOULD KNOW */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em]">
              What You Should Know
            </h3>

            <nav className="mt-7 flex max-w-[240px] flex-col gap-4">
              {policyLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="w-fit text-[12px] leading-5 text-white/90 transition-colors duration-300 hover:text-white"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mx-auto mt-16 max-w-[1400px]">
          {/* SOCIAL MEDIA NAMES */}
          <div className="flex flex-wrap items-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social}
                href="#"
                className="text-[11px] uppercase tracking-[0.12em] text-white/60 transition-all duration-300 hover:translate-y-[-2px] hover:text-white"
              >
                {social}
              </a>
            ))}
          </div>

          {/* COPYRIGHT */}
          <p className="mt-8 text-[9px] font-medium uppercase tracking-[0.2em] text-white">
            © 2026 - {settings.storeName} PERFUMES
          </p>
        </div>
      </div>
    </footer>
  );
}
