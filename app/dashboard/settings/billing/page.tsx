import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { BillingClient } from "@/components/billing/billing-client";

export default async function BillingPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/signin");

  const subscription = await prisma.subscription.findUnique({ where: { userId: session.user.id } });

  return <BillingClient subscription={JSON.parse(JSON.stringify(subscription))} />;
}
