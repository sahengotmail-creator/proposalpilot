import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Eye, FileText } from "lucide-react";
import { canAccessAnalytics } from "@/lib/feature-flags";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function AnalyticsPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/signin");

  const subscription = await prisma.subscription.findUnique({ where: { userId: session.user.id } });
  const plan = subscription?.plan || "FREE";

  if (!canAccessAnalytics(plan)) {
    return (
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Analytics</h1>
        <Card>
          <CardContent className="py-16 text-center">
            <BarChart3 className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="font-medium text-gray-700 mb-2">Analytics available on Pro and above</p>
            <p className="text-sm text-gray-400 mb-6">Upgrade to track proposal views, win rates, and more.</p>
            <Button asChild><Link href="/pricing">Upgrade to Pro</Link></Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const [proposals, events] = await Promise.all([
    prisma.proposal.findMany({ where: { userId: session.user.id } }),
    prisma.analyticsEvent.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
  ]);

  const totalViews = proposals.reduce((sum, p) => sum + p.viewCount, 0);
  const accepted = proposals.filter((p) => p.status === "ACCEPTED").length;
  const sent = proposals.filter((p) => ["SENT", "VIEWED", "ACCEPTED"].includes(p.status)).length;
  const winRate = sent > 0 ? Math.round((accepted / sent) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Analytics</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Proposals", value: proposals.length, icon: FileText },
          { label: "Total Views", value: totalViews, icon: Eye },
          { label: "Accepted", value: accepted, icon: TrendingUp },
          { label: "Win Rate", value: `${winRate}%`, icon: BarChart3 },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs text-gray-500">{stat.label}</p>
                <stat.icon className="h-4 w-4 text-blue-500" />
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>Recent Activity</CardTitle></CardHeader>
        <CardContent>
          {events.length === 0 ? (
            <p className="text-gray-400 text-sm">No events yet.</p>
          ) : (
            <div className="space-y-2">
              {events.slice(0, 20).map((e) => (
                <div key={e.id} className="flex items-center justify-between text-sm py-2 border-b last:border-0">
                  <span className="text-gray-700">{e.type.replace(/_/g, " ")}</span>
                  <span className="text-gray-400">{new Date(e.createdAt).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
