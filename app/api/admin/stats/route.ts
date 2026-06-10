import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const [userCount, proposalCount, subscriptions] = await Promise.all([
    prisma.user.count(),
    prisma.proposal.count(),
    prisma.subscription.findMany({ include: { user: { select: { email: true } } } }),
  ]);

  const activeSubscriptions = subscriptions.filter((s) => s.status === "ACTIVE").length;
  const trialUsers = subscriptions.filter((s) => s.status === "TRIALING").length;

  return NextResponse.json({
    totalUsers: userCount,
    totalProposals: proposalCount,
    activeSubscriptions,
    trialUsers,
  });
}
