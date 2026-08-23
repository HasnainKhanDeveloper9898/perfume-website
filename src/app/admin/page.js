import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const products = await prisma.product.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  const orders = await prisma.order.findMany();

  const customers = await prisma.customer.findMany();

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0,
  );

  const lowStockProducts = products.filter(
    (product) => product.stock > 0 && product.stock <= 5,
  ).length;

  const outOfStockProducts = products.filter(
    (product) => product.stock === 0,
  ).length;

  const totalOrders = orders.length;

  const totalCustomers = customers.length;

  const totalRevenue = orders.reduce((total, order) => total + order.total, 0);

  const recentProducts = products.slice(0, 5);

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      {/* HEADER */}
      <header className="flex min-h-20 items-center justify-between border-b border-black/10 bg-white px-8">
        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Stygian Administration
          </p>

          <h1 className="mt-1 text-lg font-medium text-black">Dashboard</h1>
        </div>

        <a
          href="/admin/products/new"
          className="bg-black px-6 py-3 text-[9px] uppercase tracking-[0.2em] text-white transition hover:bg-black/80"
        >
          Add Product
        </a>
      </header>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        {/* INTRO */}
        <div className="mb-10">
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Overview
          </p>

          <h2 className="mt-3 font-[var(--font-cormorant)] text-4xl text-black sm:text-5xl">
            Welcome back
          </h2>

          <p className="mt-2 text-xs text-black/45">
            Manage your Stygian perfume collection from one place.
          </p>
        </div>

        {/* STAT CARDS */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* TOTAL PRODUCTS */}
          <div className="border border-black/10 bg-white p-6">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              Total Products
            </p>

            <p className="mt-5 font-[var(--font-cormorant)] text-4xl text-black">
              {totalProducts}
            </p>

            <p className="mt-2 text-[10px] text-black/40">
              Products in collection
            </p>
          </div>

          {/* TOTAL STOCK */}
          <div className="border border-black/10 bg-white p-6">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              Total Stock
            </p>

            <p className="mt-5 font-[var(--font-cormorant)] text-4xl text-black">
              {totalStock}
            </p>

            <p className="mt-2 text-[10px] text-black/40">
              Items currently in stock
            </p>
          </div>

          {/* TOTAL ORDERS */}
          <div className="border border-black/10 bg-white p-6">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              Total Orders
            </p>

            <p className="mt-5 font-[var(--font-cormorant)] text-4xl text-black">
              {totalOrders}
            </p>

            <p className="mt-2 text-[10px] text-black/40">Orders received</p>
          </div>

          {/* TOTAL CUSTOMERS */}
          <div className="border border-black/10 bg-white p-6">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              Customers
            </p>

            <p className="mt-5 font-[var(--font-cormorant)] text-4xl text-black">
              {totalCustomers}
            </p>

            <p className="mt-2 text-[10px] text-black/40">
              Registered customers
            </p>
          </div>

          {/* LOW STOCK */}
          <div className="border border-black/10 bg-white p-6">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              Low Stock
            </p>

            <p className="mt-5 font-[var(--font-cormorant)] text-4xl text-black">
              {lowStockProducts}
            </p>

            <p className="mt-2 text-[10px] text-black/40">5 or fewer items</p>
          </div>

          {/* OUT OF STOCK */}
          <div className="border border-black/10 bg-white p-6">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              Out of Stock
            </p>

            <p className="mt-5 font-[var(--font-cormorant)] text-4xl text-black">
              {outOfStockProducts}
            </p>

            <p className="mt-2 text-[10px] text-black/40">
              Products unavailable
            </p>
          </div>

          {/* TOTAL REVENUE */}
          <div className="border border-black/10 bg-white p-6 sm:col-span-2">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              Total Revenue
            </p>

            <p className="mt-5 font-[var(--font-cormorant)] text-4xl text-black">
              Rs. {totalRevenue.toLocaleString()}
            </p>

            <p className="mt-2 text-[10px] text-black/40">
              Revenue from orders
            </p>
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <a
            href="/admin/products"
            className="group border border-black/10 bg-white p-7 transition hover:border-black/30"
          >
            <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
              Manage
            </p>

            <h3 className="mt-3 font-[var(--font-cormorant)] text-3xl text-black">
              Products
            </h3>

            <p className="mt-2 text-xs text-black/45">
              Add, edit, view and delete products.
            </p>

            <p className="mt-6 text-[9px] uppercase tracking-[0.2em] text-black transition group-hover:translate-x-1">
              Manage Products →
            </p>
          </a>

          <a
            href="/admin/products/new"
            className="group border border-black/10 bg-white p-7 transition hover:border-black/30"
          >
            <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
              Create
            </p>

            <h3 className="mt-3 font-[var(--font-cormorant)] text-3xl text-black">
              New Product
            </h3>

            <p className="mt-2 text-xs text-black/45">
              Add a new fragrance to your collection.
            </p>

            <p className="mt-6 text-[9px] uppercase tracking-[0.2em] text-black transition group-hover:translate-x-1">
              Add Product →
            </p>
          </a>
        </div>

        {/* RECENT PRODUCTS */}
        <div className="mt-10 border border-black/10 bg-white">
          <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
            <div>
              <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
                Collection
              </p>

              <h3 className="mt-1 font-[var(--font-cormorant)] text-2xl text-black">
                Recent Products
              </h3>
            </div>

            <a
              href="/admin/products"
              className="text-[9px] uppercase tracking-[0.2em] text-black/50 transition hover:text-black"
            >
              View All
            </a>
          </div>

          {recentProducts.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-xs text-black/40">No products found.</p>
            </div>
          ) : (
            <div className="divide-y divide-black/5">
              {recentProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-5 px-6 py-5"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 overflow-hidden bg-[#f5f5f5]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-black">
                        {product.name}
                      </p>

                      <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-black/40">
                        {product.category}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-black">
                      Rs. {product.price.toLocaleString()}
                    </p>

                    <p
                      className={`mt-1 text-[9px] uppercase tracking-[0.15em] ${
                        product.stock > 0 ? "text-black/40" : "text-red-500"
                      }`}
                    >
                      {product.stock > 0
                        ? `${product.stock} in stock`
                        : "Out of stock"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
