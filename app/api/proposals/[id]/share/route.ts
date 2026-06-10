import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { canUseShareLinks } from "@/lib/feature-flags";
import { addDays } from "date-fns";

function generateToken(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 16; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const sub = await prisma.subscription.findUnique({ where: { userId: session.user.id } });
  if (!canUseShareLinks(sub?.plan || "FREE")) {
    return NextResponse.json({ error: "Upgrade to use share links" }, { status: 403 });
  }

  const { id } = await params;
  const proposal = await prisma.proposal.findFirst({ where: { id, userId: session.user.id } });
  if (!proposal) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await req.json().catch(() => ({}));
  const expiresInDays = body.expiresInDays || 30;

  const token = generateToken();
  const updated = await prisma.proposal.update({
    where: { id },
    data: {
      shareToken: token,
      shareTokenExpiresAt: addDays(new Date(), expiresInDays),
      status: proposal.status === "DRAFT" ? "SENT" : proposal.status,
      sentAt: proposal.status === "DRAFT" ? new Date() : proposal.sentAt,
    },
  });

  return NextResponse.json({
    shareToken: token,
    shareUrl: `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/share/${token}`,
    expiresAt: updated.shareTokenExpiresAt,
  });
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const proposal = await prisma.proposal.findFirst({ where: { id, userId: session.user.id } });
  if (!proposal) return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json({
    shareToken: proposal.shareToken,
    shareUrl: proposal.shareToken ? `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/share/${proposal.shareToken}` : null,
    expiresAt: proposal.shareTokenExpiresAt,
  });
}
