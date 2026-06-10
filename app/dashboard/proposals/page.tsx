import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, FileText, Eye } from "lucide-react";
import { formatDate, getStatusColor, getStatusLabel } from "@/lib/utils";

export default async function ProposalsPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/signin");

  const proposals = await prisma.proposal.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Proposals</h1>
        <Button asChild>
          <Link href="/dashboard/proposals/new">
            <Plus className="h-4 w-4 mr-2" /> New Proposal
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          {proposals.length === 0 ? (
            <div className="text-center py-16">
              <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="font-medium text-gray-500">No proposals yet</p>
              <p className="text-sm text-gray-400 mb-6">Create your first AI-powered proposal in minutes</p>
              <Button asChild>
                <Link href="/dashboard/proposals/new">
                  <Plus className="h-4 w-4 mr-2" /> Create your first proposal
                </Link>
              </Button>
            </div>
          ) : (
            <div className="divide-y">
              {proposals.map((p) => (
                <Link
                  key={p.id}
                  href={`/dashboard/proposals/${p.id}`}
                  className="flex items-center justify-between p-4 hover:bg-gray-50"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{p.title}</p>
                    <p className="text-sm text-gray-500">
                      {[p.clientName, p.clientCompany].filter(Boolean).join(" · ")} · {formatDate(p.updatedAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 ml-4">
                    {p.viewCount > 0 && (
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Eye className="h-3 w-3" /> {p.viewCount}
                      </span>
                    )}
                    <Badge className={getStatusColor(p.status)} variant="outline">
                      {getStatusLabel(p.status)}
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
