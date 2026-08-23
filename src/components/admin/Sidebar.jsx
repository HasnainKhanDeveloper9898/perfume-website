"use client";

const menuItems = [
  "Dashboard",
  "Products",
  "Orders",
  "Reviews",
  "Customers",
  "Settings",
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-black/10 bg-black text-white">
      {/* LOGO */}
      <div className="flex h-20 items-center border-b border-white/10 px-7">
        <h1 className="text-sm font-medium uppercase tracking-[0.35em]">
          STYGIAN
        </h1>
      </div>

      {/* MENU */}
      <nav className="flex-1 px-4 py-8">
        <p className="mb-5 px-3 text-[9px] uppercase tracking-[0.3em] text-white/35">
          Management
        </p>

        <div className="space-y-1">
          {menuItems.map((item) => (
            <a
              key={item}
              href="#"
              className={`block px-3 py-3 text-[11px] uppercase tracking-[0.15em] transition-all duration-300 ${
                item === "Dashboard"
                  ? "bg-white text-black"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* BOTTOM */}
      <div className="border-t border-white/10 px-7 py-6">
        <p className="text-[9px] uppercase tracking-[0.2em] text-white/30">
          Stygian Admin
        </p>

        <p className="mt-2 text-[10px] text-white/50">Management Panel</p>
      </div>
    </aside>
  );
}
