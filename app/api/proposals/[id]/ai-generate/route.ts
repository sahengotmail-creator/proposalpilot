import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateProposal } from "@/lib/openai";
import { canUseAI } from "@/lib/feature-flags";
import { aiRateLimit, getIp } from "@/lib/rate-limit";
import { startOfMonth } from "date-fns";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rl = aiRateLimit(session.user.id);
  if (!rl.success) return NextResponse.json({ error: "Rate limit exceeded. Please wait before generating again." }, { status: 429 });

  const { id } = await params;
  const proposal = await prisma.proposal.findFirst({ where: { id, userId: session.user.id } });
  if (!proposal) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // Check monthly AI usage
  const sub = await prisma.subscription.findUnique({ where: { userId: session.user.id } });
  const monthlyUsage = await prisma.analyticsEvent.count({
    where: {
      userId: session.user.id,
      type: "ai_generated",
      createdAt: { gte: startOfMonth(new Date()) },
    },
  });

  if (!canUseAI(sub?.plan || "FREE", monthlyUsage)) {
    return NextResponse.json({ error: "AI generation limit reached. Upgrade to continue." }, { status: 403 });
  }

  try {
    const generated = await generateProposal({
      clientName: proposal.clientName || "Client",
      clientCompany: proposal.clientCompany || undefined,
      projectType: proposal.projectType || undefined,
      description: proposal.description || "",
      goals: proposal.goals || undefined,
      budget: proposal.budget || undefined,
      timeline: proposal.timeline || undefined,
      deliverables: proposal.deliverables || undefined,
    });

    const updated = await prisma.proposal.update({
      where: { id },
      data: {
        content: { executiveSummary: generated.executiveSummary, timeline: generated.timeline },
        scopeOfWork: generated.scopeOfWork as any,
        pricing: generated.pricing as any,
        contract: generated.contract as any,
      },
    });

    await prisma.analyticsEvent.create({
      data: { userId: session.user.id, proposalId: id, type: "ai_generated", ip: getIp(req) },
    });

    return NextResponse.json({ success: true, proposal: updated });
  } catch (err: any) {
    console.error("[ai-generate]", err);
    return NextResponse.json({ error: "Failed to generate proposal content" }, { status: 500 });
  }
}
