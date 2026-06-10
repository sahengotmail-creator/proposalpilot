import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { analyticsEventSchema } from "@/lib/validations";
import { getIp } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  const body = await req.json();
  const data = analyticsEventSchema.parse(body);

  await prisma.analyticsEvent.create({
    data: {
      userId: session?.user?.id,
      proposalId: data.proposalId,
      type: data.type,
      metadata: data.metadata as any,
      ip: getIp(req),
      userAgent: req.headers.get("user-agent"),
    },
  });

  return NextResponse.json({ success: true });
}

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const days = parseInt(searchParams.get("days") || "30");

  const since = new Date();
  since.setDate(since.getDate() - days);

  const [events, proposals] = await Promise.all([
    prisma.analyticsEvent.findMany({
      where: { userId: session.user.id, createdAt: { gte: since } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.proposal.findMany({
      where: { userId: session.user.id },
      select: { status: true, viewCount: true, createdAt: true },
    }),
  ]);

  return NextResponse.json({ events, proposals });
}
