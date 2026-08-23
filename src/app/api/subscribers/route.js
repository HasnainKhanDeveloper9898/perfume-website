import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();

    const email = body.email?.trim().toLowerCase();

    if (!email) {
      return NextResponse.json(
        { error: "Email is required." },
        { status: 400 },
      );
    }

    if (!email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email." },
        { status: 400 },
      );
    }

    const existingSubscriber = await prisma.subscriber.findUnique({
      where: {
        email,
      },
    });

    if (existingSubscriber) {
      return NextResponse.json(
        { error: "This email is already subscribed." },
        { status: 409 },
      );
    }

    const subscriber = await prisma.subscriber.create({
      data: {
        email,
      },
    });

    return NextResponse.json(
      {
        message: "Welcome to the Stygian family.",
        subscriber,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("SUBSCRIBER ERROR:", error);

    return NextResponse.json(
      { error: "Failed to subscribe." },
      { status: 500 },
    );
  }
}
