import { prisma } from "@/lib/prisma";
import DeleteButton from "./DeleteButton";

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="min-h-screen bg-[#f7f7f5]">
      <main className="min-h-screen">
        {/* HEADER */}
        <header className="flex h-20 items-center justify-between border-b border-black/10 bg-white px-8">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
              Management
            </p>

            <h1 className="mt-1 text-lg font-medium text-black">Products</h1>
          </div>

          <a
            href="/admin/products/new"
            className="bg-black px-6 py-3 text-[9px] uppercase tracking-[0.2em] text-white transition hover:bg-black/80"
          >
            Add Product
          </a>
        </header>

        {/* CONTENT */}
        <section className="p-8">
          <div className="mb-8">
            <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
              Stygian Collection
            </p>

            <h2 className="mt-3 font-[var(--font-cormorant)] text-4xl text-black">
              All Products
            </h2>

            <p className="mt-2 text-xs text-black/45">
              Manage your perfume collection.
            </p>
          </div>

          {/* TABLE */}
          <div className="overflow-hidden border border-black/10 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px]">
                <thead>
                  <tr className="border-b border-black/10">
                    <th className="px-6 py-4 text-left text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Product
                    </th>

                    <th className="px-6 py-4 text-left text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Category
                    </th>

                    <th className="px-6 py-4 text-left text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Price
                    </th>

                    <th className="px-6 py-4 text-left text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Stock
                    </th>

                    <th className="px-6 py-4 text-right text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr
                      key={product.id}
                      className="border-b border-black/5 last:border-0"
                    >
                      {/* PRODUCT */}
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-4">
                          <div className="h-16 w-16 overflow-hidden bg-[#f5f5f5]">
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
                              ID #{product.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* CATEGORY */}
                      <td className="px-6 py-5">
                        <span className="text-xs text-black/60">
                          {product.category}
                        </span>
                      </td>

                      {/* PRICE */}
                      <td className="px-6 py-5">
                        <span className="text-xs text-black">
                          Rs. {product.price.toLocaleString()}
                        </span>
                      </td>

                      {/* STOCK */}
                      <td className="px-6 py-5">
                        <span
                          className={`text-xs ${
                            product.stock > 0 ? "text-black/60" : "text-red-500"
                          }`}
                        >
                          {product.stock}
                        </span>
                      </td>

                      {/* ACTIONS */}
                      <td className="px-6 py-5">
                        <div className="flex justify-end gap-4">
                          <a
                            href={`/admin/products/${product.id}/edit`}
                            className="text-[9px] uppercase tracking-[0.15em] text-black/50 transition hover:text-black"
                          >
                            Edit
                          </a>

                          <DeleteButton productId={product.id} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
