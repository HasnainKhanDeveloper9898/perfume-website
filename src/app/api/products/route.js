import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET — Get all products
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("GET PRODUCTS ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch products." },
      { status: 500 },
    );
  }
}

// POST — Create product
export async function POST(request) {
  try {
    const body = await request.json();

    const { name, price, category, description, image, hoverImage, stock } =
      body;

    if (
      !name ||
      price === undefined ||
      !category ||
      !description ||
      !image ||
      stock === undefined
    ) {
      return NextResponse.json(
        { error: "Please fill all required fields." },
        { status: 400 },
      );
    }

    const product = await prisma.product.create({
      data: {
        name,
        price: Number(price),
        category,
        description,
        image,
        hoverImage: hoverImage || null,
        stock: Number(stock),
      },
    });

    return NextResponse.json(product, {
      status: 201,
    });
  } catch (error) {
    console.error("CREATE PRODUCT ERROR:", error);

    return NextResponse.json(
      { error: "Failed to create product." },
      { status: 500 },
    );
  }
}

// DELETE — Delete product
export async function DELETE(request) {
  try {
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: "Product ID is required." },
        { status: 400 },
      );
    }

    await prisma.product.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      message: "Product deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE PRODUCT ERROR:", error);

    return NextResponse.json(
      { error: "Failed to delete product." },
      { status: 500 },
    );
  }
}
