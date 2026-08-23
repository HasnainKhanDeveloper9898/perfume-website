import { prisma } from "@/lib/prisma";

export default async function AdminOrders() {
  const orders = await prisma.order.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
  });

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      {/* HEADER */}
      <header className="flex min-h-20 items-center justify-between border-b border-black/10 bg-white px-8">
        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Stygian Administration
          </p>

          <h1 className="mt-1 text-lg font-medium text-black">Orders</h1>
        </div>

        <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
          {orders.length} Orders
        </p>
      </header>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        {/* INTRO */}
        <div className="mb-10">
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Management
          </p>

          <h2 className="mt-3 font-[var(--font-cormorant)] text-4xl text-black sm:text-5xl">
            Customer Orders
          </h2>

          <p className="mt-2 text-xs text-black/45">
            View and manage orders placed by your customers.
          </p>
        </div>

        {/* ORDERS */}
        <div className="border border-black/10 bg-white">
          {orders.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
                No Orders
              </p>

              <p className="mt-3 font-[var(--font-cormorant)] text-2xl text-black">
                No customer orders yet
              </p>
            </div>
          ) : (
            <>
              {/* DESKTOP TABLE */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-black/10 text-left">
                      <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                        Order
                      </th>

                      <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                        Customer
                      </th>

                      <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                        Items
                      </th>

                      <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                        Total
                      </th>

                      <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                        Status
                      </th>

                      <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                        Date
                      </th>
                      <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-black/5">
                    {orders.map((order) => (
                      <tr
                        key={order.id}
                        className="transition hover:bg-[#fafafa]"
                      >
                        {/* ORDER ID */}
                        <td className="px-6 py-5">
                          <p className="text-xs font-medium text-black">
                            #{order.id}
                          </p>
                        </td>

                        {/* CUSTOMER */}
                        <td className="px-6 py-5">
                          <p className="text-xs font-medium text-black">
                            {order.customerName}
                          </p>

                          <p className="mt-1 text-[10px] text-black/40">
                            {order.email}
                          </p>
                        </td>

                        {/* ITEMS */}
                        <td className="px-6 py-5">
                          <div className="space-y-1">
                            {order.items.map((item) => (
                              <p
                                key={item.id}
                                className="text-[10px] text-black/60"
                              >
                                {item.product.name} × {item.quantity}
                              </p>
                            ))}
                          </div>
                        </td>

                        {/* TOTAL */}
                        <td className="px-6 py-5">
                          <p className="text-xs text-black">
                            Rs. {order.total.toLocaleString()}
                          </p>
                        </td>

                        {/* STATUS */}
                        <td className="px-6 py-5">
                          <span className="inline-block border border-black/10 px-3 py-1 text-[9px] uppercase tracking-[0.15em] text-black/60">
                            {order.status}
                          </span>
                        </td>

                        {/* DATE */}
                        <td className="px-6 py-5">
                          <p className="text-[10px] text-black/50">
                            {new Date(order.createdAt).toLocaleDateString(
                              "en-GB",
                            )}
                          </p>
                        </td>
                        <td className="px-6 py-5">
                          <a
                            href={`/admin/orders/${order.id}`}
                            className="text-[9px] uppercase tracking-[0.2em] text-black underline underline-offset-4 transition hover:text-black/50"
                          >
                            View
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* MOBILE ORDERS */}
              <div className="divide-y divide-black/5 md:hidden">
                {orders.map((order) => (
                  <div key={order.id} className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-black">
                          Order #{order.id}
                        </p>

                        <p className="mt-1 text-[10px] text-black/40">
                          {order.customerName}
                        </p>
                      </div>

                      <span className="border border-black/10 px-3 py-1 text-[9px] uppercase tracking-[0.15em] text-black/60">
                        {order.status}
                      </span>
                    </div>

                    <div className="mt-5">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex justify-between text-[10px]"
                        >
                          <span className="text-black/60">
                            {item.product.name} × {item.quantity}
                          </span>

                          <span className="text-black">
                            Rs. {item.price.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-4">
                      <p className="text-[10px] text-black/40">
                        {new Date(order.createdAt).toLocaleDateString("en-GB")}
                      </p>

                      <p className="text-xs font-medium text-black">
                        Rs. {order.total.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
