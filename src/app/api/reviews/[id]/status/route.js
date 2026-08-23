import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;

    const reviewId = Number(id);

    const body = await request.json();

    const { status } = body;

    const allowedStatuses = ["Pending", "Approved", "Hidden"];

    if (!allowedStatuses.includes(status)) {
      return NextResponse.json(
        {
          error: "Invalid review status",
        },
        {
          status: 400,
        },
      );
    }

    const review = await prisma.review.update({
      where: {
        id: reviewId,
      },
      data: {
        status,
      },
    });

    return NextResponse.json({
      success: true,
      review,
    });
  } catch (error) {
    console.error("Review status error:", error);

    return NextResponse.json(
      {
        error: "Failed to update review status",
      },
      {
        status: 500,
      },
    );
  }
}
