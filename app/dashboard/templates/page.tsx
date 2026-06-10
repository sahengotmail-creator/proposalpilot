import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Layers, Lock } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function TemplatesPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/signin");

  const templates = await prisma.template.findMany({
    where: { OR: [{ userId: session.user.id }, { isPublic: true }] },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Templates</h1>
      {templates.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <Layers className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="font-medium text-gray-500">No templates yet</p>
            <p className="text-sm text-gray-400">Save a proposal as a template to reuse it.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {templates.map((t) => (
            <Card key={t.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{t.name}</CardTitle>
                  {t.isPublic ? (
                    <Badge variant="secondary">Public</Badge>
                  ) : (
                    <Lock className="h-4 w-4 text-gray-400" />
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {t.description && <p className="text-sm text-gray-500 mb-2">{t.description}</p>}
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  {t.category && <Badge variant="outline">{t.category}</Badge>}
                  <span>{formatDate(t.createdAt)}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
