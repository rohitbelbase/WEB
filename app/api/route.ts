import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { distanceInKm } from "@/lib/distance";

export const runtime = "nodejs";

// GET /api/location?userId=1&maxDistanceKm=20
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = Number(searchParams.get("userId"));
    const maxDistanceKm = Number(searchParams.get("maxDistanceKm") ?? 20);

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Missing userId" },
        { status: 400 }
      );
    }

    const me = await prisma.user.findUnique({ where: { id: userId } });

    if (!me || me.latitude == null || me.longitude == null) {
      return NextResponse.json(
        { success: false, message: "User location not set" },
        { status: 400 }
      );
    }

    const others = await prisma.user.findMany({
      where: {
        id: { not: userId },
        latitude: { not: null },
        longitude: { not: null },
      },
      select: {
        id: true,
        name: true,
        latitude: true,
        longitude: true,
      },
    });

    const matches = others
      .map((u) => ({
        id: u.id,
        name: u.name,
        distanceKm: distanceInKm(
          me.latitude!,
          me.longitude!,
          u.latitude!,
          u.longitude!
        ),
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm);

    return NextResponse.json({ success: true, matches });
  } catch (error) {
    console.error("Matches API error:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
