import { prisma } from "@/lib/prisma";
import EditProductForm from "./EditProductForm";

export default async function EditProductPage({ params }) {
  const { id } = await params;

  const product = await prisma.product.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f7f5]">
        <div className="text-center">
          <h1 className="font-[var(--font-cormorant)] text-4xl text-black">
            Product Not Found
          </h1>

          <a
            href="/admin/products"
            className="mt-6 inline-block bg-black px-6 py-3 text-[9px] uppercase tracking-[0.2em] text-white"
          >
            Back to Products
          </a>
        </div>
      </main>
    );
  }

  return <EditProductForm product={product} />;
}
