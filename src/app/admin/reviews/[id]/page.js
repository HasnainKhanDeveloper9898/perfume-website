import { prisma } from "@/lib/prisma";
import Link from "next/link";
import StatusSelector from "./StatusSelector";

export default async function ReviewDetails({ params }) {
  const { id } = await params;

  const review = await prisma.review.findUnique({
    where: {
      id: Number(id),
    },
    include: {
      product: true,
    },
  });

  if (!review) {
    return (
      <main className="min-h-screen bg-[#f7f7f5] p-10">
        <h1 className="font-[var(--font-cormorant)] text-4xl">
          Review Not Found
        </h1>

        <Link
          href="/admin/reviews"
          className="mt-5 inline-block text-xs underline"
        >
          ← Back to Reviews
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5]">
      <header className="flex min-h-20 items-center justify-between border-b border-black/10 bg-white px-8">
        <div>
          <p className="text-[9px] uppercase tracking-[0.3em] text-black/40">
            Stygian Administration
          </p>

          <h1 className="mt-1 text-lg font-medium">Review Details</h1>
        </div>

        <Link
          href="/admin/reviews"
          className="text-[9px] uppercase tracking-[0.2em] text-black/50"
        >
          ← Back
        </Link>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
        <div className="border border-black/10 bg-white p-8">
          <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
            Customer
          </p>

          <h2 className="mt-3 font-[var(--font-cormorant)] text-4xl">
            {review.name}
          </h2>

          <p className="mt-2 text-xs text-black/45">{review.email}</p>

          <div className="mt-10 border-t border-black/10 pt-8">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              Product
            </p>

            <p className="mt-2 text-sm">{review.product.name}</p>
          </div>

          <div className="mt-8 border-t border-black/10 pt-8">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              Rating
            </p>

            <p className="mt-3 text-xl">
              {"★".repeat(review.rating)}
              <span className="text-black/20">
                {"★".repeat(5 - review.rating)}
              </span>
            </p>
          </div>

          <div className="mt-8 border-t border-black/10 pt-8">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              Review
            </p>

            <p className="mt-3 text-sm leading-7 text-black/60">
              {review.comment}
            </p>
          </div>

          <div className="mt-8 border-t border-black/10 pt-8">
            <p className="text-[9px] uppercase tracking-[0.2em] text-black/40">
              Status
            </p>

            <StatusSelector
              reviewId={review.id}
              currentStatus={review.status}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
