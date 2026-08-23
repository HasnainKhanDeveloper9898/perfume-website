import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ReviewsPage() {
  const reviews = await prisma.review.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      product: true,
    },
  });

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <header className="flex min-h-20 items-center justify-between border-b border-black/10 bg-white px-8">
        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Stygian Administration
          </p>

          <h1 className="mt-1 text-lg font-medium text-black">Reviews</h1>
        </div>

        <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
          {reviews.length} Reviews
        </p>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="mb-10">
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Customer Feedback
          </p>

          <h2 className="mt-3 font-[var(--font-cormorant)] text-4xl text-black sm:text-5xl">
            Reviews
          </h2>

          <p className="mt-2 text-xs text-black/45">
            Manage customer reviews and product feedback.
          </p>
        </div>

        <div className="border border-black/10 bg-white">
          {reviews.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
                No Reviews
              </p>

              <p className="mt-3 font-[var(--font-cormorant)] text-2xl text-black">
                No reviews found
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
                      Product
                    </th>

                    <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Rating
                    </th>

                    <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Status
                    </th>

                    <th className="px-6 py-5 text-[9px] uppercase tracking-[0.2em] text-black/40">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-black/5">
                  {reviews.map((review) => (
                    <tr
                      key={review.id}
                      className="transition hover:bg-[#fafafa]"
                    >
                      <td className="px-6 py-5">
                        <p className="text-xs font-medium text-black">
                          {review.name}
                        </p>

                        <p className="mt-1 text-[10px] text-black/40">
                          {review.email}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <p className="text-xs text-black">
                          {review.product.name}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <p className="text-xs text-black">
                          {"★".repeat(review.rating)}
                          <span className="text-black/20">
                            {"★".repeat(5 - review.rating)}
                          </span>
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <span className="border border-black/10 px-3 py-2 text-[9px] uppercase tracking-[0.15em]">
                          {review.status}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <Link
                          href={`/admin/reviews/${review.id}`}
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
