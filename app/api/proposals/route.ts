import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createProposalSchema } from "@/lib/validations";
import { canCreateProposal } from "@/lib/feature-flags";
import { apiRateLimit, getIp } from "@/lib/rate-limit";

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const proposals = await prisma.proposal.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
  });

  return NextResponse.json(proposals);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rl = apiRateLimit(session.user.id);
  if (!rl.success) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const sub = await prisma.subscription.findUnique({ where: { userId: session.user.id } });
  const count = await prisma.proposal.count({ where: { userId: session.user.id } });

  if (!canCreateProposal(sub?.plan || "FREE", count)) {
    return NextResponse.json({ error: "Proposal limit reached. Upgrade to create more." }, { status: 403 });
  }

  const body = await req.json();
  const data = createProposalSchema.parse(body);

  const proposal = await prisma.proposal.create({
    data: { ...data, userId: session.user.id },
  });

  await prisma.analyticsEvent.create({
    data: { userId: session.user.id, proposalId: proposal.id, type: "proposal_created", ip: getIp(req) },
  });

  return NextResponse.json(proposal, { status: 201 });
}
