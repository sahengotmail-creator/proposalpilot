import { getServerSession } from "next-auth";
import { redirect, notFound } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ProposalEditor } from "@/components/proposals/proposal-editor";

export default async function ProposalDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/signin");

  const { id } = await params;
  const [proposal, subscription] = await Promise.all([
    prisma.proposal.findFirst({ where: { id, userId: session.user.id } }),
    prisma.subscription.findUnique({ where: { userId: session.user.id } }),
  ]);

  if (!proposal) notFound();

  return <ProposalEditor proposal={JSON.parse(JSON.stringify(proposal))} subscription={JSON.parse(JSON.stringify(subscription))} />;
}
