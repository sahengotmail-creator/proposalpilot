import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Plus, TrendingUp, Eye, CheckCircle, Send } from "lucide-react";
import { formatDate, getStatusColor, getStatusLabel } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/signin");

  const [proposals, subscription] = await Promise.all([
    prisma.proposal.findMany({
      where: { userId: session.user.id },
      orderBy: { updatedAt: "desc" },
      take: 10,
    }),
    prisma.subscription.findUnique({ where: { userId: session.user.id } }),
  ]);

  const stats = {
    total: proposals.length,
    sent: proposals.filter((p) => ["SENT", "VIEWED", "ACCEPTED"].includes(p.status)).length,
    accepted: proposals.filter((p) => p.status === "ACCEPTED").length,
    winRate: proposals.length > 0
      ? Math.round((proposals.filter((p) => p.status === "ACCEPTED").length / Math.max(proposals.filter((p) => p.status !== "DRAFT").length, 1)) * 100)
      : 0,
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Welcome back, {session.user.name?.split(" ")[0] || "there"}</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/proposals/new">
            <Plus className="h-4 w-4 mr-2" /> New Proposal
          </Link>
        </Button>
      </div>

      {/* Trial banner */}
      {subscription?.status === "TRIALING" && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-center justify-between">
          <div>
            <p className="font-medium text-blue-900">You&apos;re on a free trial</p>
            <p className="text-sm text-blue-700">Upgrade to unlock all features and never lose access.</p>
          </div>
          <Button asChild size="sm">
            <Link href="/pricing">Upgrade now</Link>
          </Button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Proposals", value: stats.total, icon: FileText, color: "text-blue-600" },
          { label: "Sent", value: stats.sent, icon: Send, color: "text-purple-600" },
          { label: "Accepted", value: stats.accepted, icon: CheckCircle, color: "text-green-600" },
          { label: "Win Rate", value: `${stats.winRate}%`, icon: TrendingUp, color: "text-orange-600" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-500">{stat.label}</p>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent proposals */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Recent Proposals</CardTitle>
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/proposals">View all</Link>
          </Button>
        </CardHeader>
        <CardContent>
          {proposals.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="font-medium text-gray-500">No proposals yet</p>
              <p className="text-sm text-gray-400 mb-4">Create your first proposal to get started</p>
              <Button asChild size="sm">
                <Link href="/dashboard/proposals/new">
                  <Plus className="h-4 w-4 mr-2" /> Create proposal
                </Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {proposals.map((proposal) => (
                <Link
                  key={proposal.id}
                  href={`/dashboard/proposals/${proposal.id}`}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 border"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{proposal.title}</p>
                    <p className="text-xs text-gray-500">
                      {proposal.clientName} {proposal.clientCompany ? `· ${proposal.clientCompany}` : ""}
                      {" · "}
                      {formatDate(proposal.updatedAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 ml-4">
                    {proposal.viewCount > 0 && (
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Eye className="h-3 w-3" /> {proposal.viewCount}
                      </span>
                    )}
                    <Badge className={getStatusColor(proposal.status)} variant="outline">
                      {getStatusLabel(proposal.status)}
                    </Badge>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
