import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function CustomerDetails({ params }) {
  const { id } = await params;

  const customerId = Number(id);

  const customer = await prisma.customer.findUnique({
    where: {
      id: customerId,
    },
    include: {
      orders: {
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  if (!customer) {
    return (
      <main className="min-h-screen bg-[#f7f7f5]">
        <section className="mx-auto max-w-4xl px-6 py-20">
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Stygian Administration
          </p>

          <h1 className="mt-3 font-[var(--font-cormorant)] text-4xl">
            Customer Not Found
          </h1>

          <Link
            href="/admin/customers"
            className="mt-8 inline-block text-[9px] uppercase tracking-[0.2em] underline"
          >
            ← Back to Customers
          </Link>
        </section>
      </main>
    );
  }

  const totalSpent = customer.orders.reduce(
    (total, order) => total + order.total,
    0,
  );

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <header className="flex min-h-20 items-center justify-between border-b border-black/10 bg-white px-8">
        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Stygian Administration
          </p>

          <h1 className="mt-1 text-lg font-medium">Customer Details</h1>
        </div>

        <Link
          href="/admin/customers"
          className="text-[9px] uppercase tracking-[0.2em] text-black/50"
        >
          ← Back
        </Link>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-12 lg:px-8">
        <div className="mb-10">
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Customer
          </p>

          <h2 className="mt-3 font-[var(--font-cormorant)] text-4xl sm:text-5xl">
            {customer.name}
          </h2>

          <p className="mt-2 text-xs text-black/45">{customer.email}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="border border-black/10 bg-white p-7">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              Total Orders
            </p>

            <p className="mt-4 font-[var(--font-cormorant)] text-4xl">
              {customer.orders.length}
            </p>
          </div>

          <div className="border border-black/10 bg-white p-7">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              Total Spent
            </p>

            <p className="mt-4 font-[var(--font-cormorant)] text-4xl">
              Rs. {totalSpent.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="mt-6 border border-black/10 bg-white">
          <div className="border-b border-black/10 px-7 py-5">
            <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
              History
            </p>

            <h3 className="mt-1 font-[var(--font-cormorant)] text-2xl">
              Order History
            </h3>
          </div>

          {customer.orders.length === 0 ? (
            <div className="px-7 py-12 text-center">
              <p className="text-xs text-black/40">No orders yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-black/5">
              {customer.orders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between gap-5 px-7 py-5"
                >
                  <div>
                    <p className="text-xs font-medium">Order #{order.id}</p>

                    <p className="mt-1 text-[10px] text-black/40">
                      {new Date(order.createdAt).toLocaleDateString("en-GB")}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs">
                      Rs. {order.total.toLocaleString()}
                    </p>

                    <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-black/40">
                      {order.status}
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
