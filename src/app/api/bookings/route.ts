import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { bookingSchema } from "@/lib/validations/booking";
import { sendBookingConfirmation } from "@/lib/mailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const parsed = bookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const booking = await prisma.booking.create({
      data: {
        fullName: data.fullName,
        phone: data.phone,
        email: data.email,
        pickupAddress: data.pickupAddress,
        destinationAddress: data.destinationAddress,
        itemCategory: data.itemCategory,
        itemDescription: data.itemDescription,
        numberOfItems: data.numberOfItems,
        weight: data.weight ?? null,
        preferredDate: new Date(data.preferredDate),
        additionalNotes: data.additionalNotes ?? null,
        status: "PENDING",
      },
    });

    // Send confirmation emails (non-blocking)
    sendBookingConfirmation({
      id: booking.id,
      fullName: booking.fullName,
      email: booking.email,
      phone: booking.phone,
      pickupAddress: booking.pickupAddress,
      destinationAddress: booking.destinationAddress,
      itemCategory: booking.itemCategory,
      itemDescription: booking.itemDescription,
      numberOfItems: booking.numberOfItems,
      preferredDate: booking.preferredDate.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
    }).catch(console.error);

    return NextResponse.json(
      { success: true, booking: { id: booking.id, status: booking.status } },
      { status: 201 }
    );
  } catch (error) {
    console.error("Booking API error:", error);
    return NextResponse.json(
      { error: "Failed to create booking. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const status = searchParams.get("status") || undefined;
  const search = searchParams.get("search") || undefined;

  const where = {
    ...(status ? { status: status as "PENDING" | "CONFIRMED" | "IN_TRANSIT" | "DELIVERED" | "CANCELLED" } : {}),
    ...(search
      ? {
          OR: [
            { fullName: { contains: search, mode: "insensitive" as const } },
            { email: { contains: search, mode: "insensitive" as const } },
            { phone: { contains: search } },
          ],
        }
      : {}),
  };

  const [bookings, total] = await Promise.all([
    prisma.booking.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.booking.count({ where }),
  ]);

  return NextResponse.json({ bookings, total, page, limit });
}
