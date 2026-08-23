import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function CustomersPage() {
  const customers = await prisma.customer.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      orders: true,
    },
  });

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <header className="flex min-h-20 items-center justify-between border-b border-black/10 bg-white px-8">
        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Stygian Administration
          </p>

          <h1 className="mt-1 text-lg font-medium text-black">Customers</h1>
        </div>

        <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
          {customers.length} Customers
        </p>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-10">
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Management
          </p>

          <h2 className="mt-3 font-[var(--font-cormorant)] text-4xl text-black sm:text-5xl">
            Customers
          </h2>

          <p className="mt-2 text-xs text-black/45">
            View and manage your customer base.
          </p>
        </div>

        <div className="border border-black/10 bg-white">
          {customers.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
                No Customers
              </p>

              <p className="mt-3 font-[var(--font-cormorant)] text-2xl text-black">
                No customers found
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-black/10 text-left">
                    <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Customer
                    </th>

                    <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Email
                    </th>

                    <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Orders
                    </th>

                    <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Joined
                    </th>

                    <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-black/5">
                  {customers.map((customer) => (
                    <tr
                      key={customer.id}
                      className="transition hover:bg-[#fafafa]"
                    >
                      <td className="px-6 py-5">
                        <p className="text-xs font-medium text-black">
                          {customer.name}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <p className="text-xs text-black/50">
                          {customer.email}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <p className="text-xs text-black">
                          {customer.orders.length}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <p className="text-[10px] text-black/50">
                          {new Date(customer.createdAt).toLocaleDateString(
                            "en-GB",
                          )}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <Link
                          href={`/admin/customers/${customer.id}`}
                          className="text-[9px] uppercase tracking-[0.2em] text-black underline underline-offset-4"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
