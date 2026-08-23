import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    const customerId = Number(id);

    const customer = await prisma.customer.findUnique({
      where: {
        id: customerId,
      },
      include: {
        orders: true,
      },
    });

    if (!customer) {
      return NextResponse.json(
        { error: "Customer not found" },
        { status: 404 },
      );
    }

    if (customer.orders.length > 0) {
      return NextResponse.json(
        {
          error: "Customer with existing orders cannot be deleted.",
        },
        { status: 400 },
      );
    }

    await prisma.customer.delete({
      where: {
        id: customerId,
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("Customer delete error:", error);

    return NextResponse.json(
      {
        error: "Failed to delete customer",
      },
      { status: 500 },
    );
  }
}
