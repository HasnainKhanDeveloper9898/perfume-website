"use client";

import { useEffect, useState } from "react";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";

const navLinks = [
  { name: "MEN", href: "#men" },
  { name: "WOMEN", href: "#women" },
  { name: "BUNDLES", href: "#bundles" },
  { name: "GIFT SETS", href: "#gift-sets" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const [storeName, setStoreName] = useState("STYGIAN");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    async function loadStoreName() {
      try {
        const response = await fetch("/api/settings");

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to load settings");
        }

        setStoreName(data.storeName || "STYGIAN");
      } catch (error) {
        console.error("Navbar settings error:", error);
      }
    }

    loadStoreName();
  }, []);

  const whiteNavbar = isScrolled || isHovered || isMenuOpen;

  return (
    <header
      className="fixed left-0 top-0 z-50 w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Announcement Bar */}
      <div
        className={`px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.25em] transition-all duration-500 sm:text-xs ${
          whiteNavbar ? "bg-white text-black" : "bg-white text-black"
        }`}
      >
        Complimentary delivery on orders over Rs. 5,000
      </div>

      {/* Main Navbar */}
      <nav
        className={`border-b transition-all duration-500 ${
          whiteNavbar
            ? "border-black/10 bg-white shadow-sm"
            : "border-white/10 bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-24 lg:px-10">
          {/* Mobile Menu */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`flex h-10 w-10 items-center justify-center transition-colors duration-300 lg:hidden ${
              whiteNavbar ? "text-black" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X size={22} strokeWidth={1.5} />
            ) : (
              <Menu size={22} strokeWidth={1.5} />
            )}
          </button>

          {/* Logo */}
          <a
            href="#men"
            className={`absolute left-1/2 -translate-x-1/2 font-[var(--font-cormorant)] text-3xl font-semibold tracking-[0.25em] transition-colors duration-500 sm:text-4xl ${
              whiteNavbar ? "text-black" : "text-white"
            }`}
          >
            {storeName}
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`py-3 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                  whiteNavbar ? "text-black" : "text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="ml-auto flex items-center gap-4">
            {/* Search */}
            <button
              className={`hidden transition-colors duration-300 lg:block ${
                whiteNavbar ? "text-black" : "text-white"
              }`}
              aria-label="Search"
            >
              <Search size={19} strokeWidth={1.5} />
            </button>

            {/* Account */}
            <button
              className={`hidden transition-colors duration-300 lg:block ${
                whiteNavbar ? "text-black" : "text-white"
              }`}
              aria-label="Account"
            >
              <User size={19} strokeWidth={1.5} />
            </button>

            {/* Cart */}
            <button
              className={`relative transition-colors duration-300 ${
                whiteNavbar ? "text-black" : "text-white"
              }`}
              aria-label="Shopping bag"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />

              <span
                className={`absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold ${
                  whiteNavbar ? "bg-black text-white" : "bg-white text-black"
                }`}
              >
                0
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`overflow-hidden transition-all duration-500 lg:hidden ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-black/10 bg-white px-6 py-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block border-b border-black/10 py-4 text-sm uppercase tracking-[0.2em] text-black transition-all duration-300 hover:pl-2"
              >
                {link.name}
              </a>
            ))}

            <div className="mt-5 flex gap-5">
              <button className="flex items-center gap-2 text-xs uppercase tracking-widest text-black">
                <Search size={16} />
                Search
              </button>

              <button className="flex items-center gap-2 text-xs uppercase tracking-widest text-black">
                <User size={16} />
                Account
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
