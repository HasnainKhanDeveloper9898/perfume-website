import { prisma } from "@/lib/prisma";
import Link from "next/link";
import StatusSelector from "./StatusSelector";

export default async function OrderDetails({ params }) {
  const { id } = await params;

  const orderId = Number(id);

  const order = await prisma.order.findUnique({
    where: {
      id: orderId,
    },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
  });

  if (!order) {
    return (
      <main className="min-h-screen bg-[#f7f7f5]">
        <section className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Stygian Administration
          </p>

          <h1 className="mt-3 font-[var(--font-cormorant)] text-4xl text-black">
            Order Not Found
          </h1>

          <Link
            href="/admin/orders"
            className="mt-8 inline-block text-[9px] uppercase tracking-[0.2em] text-black underline underline-offset-4"
          >
            ← Back to Orders
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      {/* HEADER */}
      <header className="flex min-h-20 items-center justify-between border-b border-black/10 bg-white px-8">
        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Stygian Administration
          </p>

          <h1 className="mt-1 text-lg font-medium text-black">
            Order #{order.id}
          </h1>
        </div>

        <Link
          href="/admin/orders"
          className="text-[9px] uppercase tracking-[0.2em] text-black/50 transition hover:text-black"
        >
          ← Back to Orders
        </Link>
      </header>

      {/* CONTENT */}
      <section className="mx-auto max-w-5xl px-6 py-12 lg:px-8">
        {/* INTRO */}
        <div className="mb-10">
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Order Details
          </p>

          <h2 className="mt-3 font-[var(--font-cormorant)] text-4xl text-black sm:text-5xl">
            Order #{order.id}
          </h2>

          <p className="mt-2 text-xs text-black/45">
            Complete information about this customer order.
          </p>
        </div>

        {/* CUSTOMER + ORDER INFO */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* CUSTOMER */}
          <div className="border border-black/10 bg-white p-7">
            <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
              Customer
            </p>

            <h3 className="mt-4 font-[var(--font-cormorant)] text-3xl text-black">
              {order.customerName}
            </h3>

            <p className="mt-2 text-xs text-black/45">{order.email}</p>
          </div>

          {/* ORDER STATUS */}
          <div className="border border-black/10 bg-white p-7">
            <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
              Status
            </p>
            <StatusSelector orderId={order.id} currentStatus={order.status} />

            <p className="mt-4 text-[10px] text-black/40">
              Ordered on {new Date(order.createdAt).toLocaleDateString("en-GB")}
            </p>
          </div>
        </div>

        {/* PRODUCTS */}
        <div className="mt-6 border border-black/10 bg-white">
          <div className="border-b border-black/10 px-7 py-5">
            <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
              Items
            </p>

            <h3 className="mt-1 font-[var(--font-cormorant)] text-2xl text-black">
              Ordered Products
            </h3>
          </div>

          <div className="divide-y divide-black/5">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-6 px-7 py-6"
              >
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 overflow-hidden bg-[#f5f5f5]">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-black">
                      {item.product.name}
                    </p>

                    <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-black/40">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xs text-black">
                    Rs. {item.price.toLocaleString()}
                  </p>

                  <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-black/40">
                    Unit Price
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* TOTAL */}
          <div className="border-t border-black/10 px-7 py-6">
            <div className="flex items-center justify-between">
              <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
                Order Total
              </p>

              <p className="font-[var(--font-cormorant)] text-3xl text-black">
                Rs. {order.total.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
