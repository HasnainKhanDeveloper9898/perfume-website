import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;

    const productId = Number(id);

    if (!Number.isInteger(productId)) {
      return NextResponse.json(
        { error: "Invalid product ID." },
        { status: 400 },
      );
    }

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

    const product = await prisma.product.findUnique({
      where: {
        id: productId,
      },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Product not found." },
        { status: 404 },
      );
    }

    const updatedProduct = await prisma.product.update({
      where: {
        id: productId,
      },
      data: {
        name: name.trim(),
        price: Number(price),
        category,
        description: description.trim(),
        image: image.trim(),
        hoverImage: hoverImage?.trim() || null,
        stock: Number(stock),
      },
    });

    return NextResponse.json(
      {
        message: "Product updated successfully.",
        product: updatedProduct,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("UPDATE PRODUCT ERROR:", error);

    return NextResponse.json(
      {
        error: "Failed to update product.",
        details: error.message,
      },
      { status: 500 },
    );
  }
}
