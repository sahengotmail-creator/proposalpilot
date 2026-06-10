import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Users, FileText, CreditCard, TrendingUp } from "lucide-react";

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== "ADMIN") redirect("/dashboard");

  const [userCount, proposalCount, subscriptions] = await Promise.all([
    prisma.user.count(),
    prisma.proposal.count(),
    prisma.subscription.findMany(),
  ]);

  const activeSubscriptions = subscriptions.filter((s) => s.status === "ACTIVE").length;
  const trialUsers = subscriptions.filter((s) => s.status === "TRIALING").length;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: userCount, icon: Users },
          { label: "Total Proposals", value: proposalCount, icon: FileText },
          { label: "Active Subscriptions", value: activeSubscriptions, icon: CreditCard },
          { label: "Trial Users", value: trialUsers, icon: TrendingUp },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <stat.icon className="h-8 w-8 text-blue-600" />
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
