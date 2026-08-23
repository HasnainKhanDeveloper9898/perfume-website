import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const settings = await prisma.setting.findMany();

    const data = {};

    settings.forEach((setting) => {
      data[setting.key] = setting.value;
    });

    return NextResponse.json(data);
  } catch (error) {
    console.error("Settings GET error:", error);

    return NextResponse.json(
      {
        error: "Failed to load settings",
      },
      {
        status: 500,
      },
    );
  }
}

export async function PUT(request) {
  try {
    const body = await request.json();

    const { storeName, storeEmail, contactNumber, currency, description } =
      body;

    const settings = {
      storeName,
      storeEmail,
      contactNumber,
      currency,
      description,
    };

    for (const [key, value] of Object.entries(settings)) {
      await prisma.setting.upsert({
        where: {
          key,
        },
        update: {
          value: String(value ?? ""),
        },
        create: {
          key,
          value: String(value ?? ""),
        },
      });
    }

    return NextResponse.json({
      success: true,
      message: "Settings saved successfully",
    });
  } catch (error) {
    console.error("Settings PUT error:", error);

    return NextResponse.json(
      {
        error: "Failed to save settings",
      },
      {
        status: 500,
      },
    );
  }
}
