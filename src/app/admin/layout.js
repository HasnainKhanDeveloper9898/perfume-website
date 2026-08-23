import Link from "next/link";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#f7f7f5]">
      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 z-50 hidden h-screen w-64 border-r border-black/10 bg-white lg:block">
        {/* LOGO */}
        <div className="flex h-20 items-center border-b border-black/10 px-7">
          <div>
            <p className="font-[var(--font-cormorant)] text-2xl tracking-wide text-black">
              STYGIAN
            </p>

            <p className="mt-1 text-[7px] uppercase tracking-[0.35em] text-black/40">
              Administration
            </p>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="px-4 py-7">
          <p className="mb-4 px-3 text-[8px] uppercase tracking-[0.25em] text-black/35">
            Main Menu
          </p>

          <div className="space-y-1">
            <Link
              href="/admin"
              className="block px-3 py-3 text-[9px] uppercase tracking-[0.18em] text-black/60 transition hover:bg-[#f7f7f5] hover:text-black"
            >
              Dashboard
            </Link>

            <Link
              href="/admin/products"
              className="block px-3 py-3 text-[9px] uppercase tracking-[0.18em] text-black/60 transition hover:bg-[#f7f7f5] hover:text-black"
            >
              Products
            </Link>

            <Link
              href="/admin/orders"
              className="block px-3 py-3 text-[9px] uppercase tracking-[0.18em] text-black/40 transition hover:bg-[#f7f7f5] hover:text-black"
            >
              Orders
            </Link>

            <Link
              href="/admin/customers"
              className="block px-3 py-3 text-[9px] uppercase tracking-[0.18em] text-black/40 transition hover:bg-[#f7f7f5] hover:text-black"
            >
              Customers
            </Link>

            <Link
              href="/admin/reviews"
              className="block px-3 py-3 text-[9px] uppercase tracking-[0.18em] text-black/40 transition hover:bg-[#f7f7f5] hover:text-black"
            >
              Reviews
            </Link>
          </div>

          <div className="my-7 border-t border-black/10" />

          <p className="mb-4 px-3 text-[8px] uppercase tracking-[0.25em] text-black/35">
            System
          </p>

          <Link
            href="/admin/settings"
            className="block px-3 py-3 text-[9px] uppercase tracking-[0.18em] text-black/40 transition hover:bg-[#f7f7f5] hover:text-black"
          >
            Settings
          </Link>
        </nav>

        {/* FOOTER */}
        <div className="absolute bottom-0 left-0 w-full border-t border-black/10 px-7 py-5">
          <p className="text-[8px] uppercase tracking-[0.2em] text-black/30">
            Stygian Admin
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="lg:ml-64">{children}</div>
    </div>
  );
}
