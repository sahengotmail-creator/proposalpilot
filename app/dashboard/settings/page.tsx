import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User, CreditCard, ArrowRight } from "lucide-react";

export default async function SettingsPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/auth/signin");

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      <div className="space-y-4">
        {[
          { href: "/dashboard/settings/profile", icon: User, title: "Profile", description: "Update your name, company, and personal details." },
          { href: "/dashboard/settings/billing", icon: CreditCard, title: "Billing", description: "Manage your subscription and payment methods." },
        ].map((item) => (
          <Link key={item.href} href={item.href}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 rounded-lg"><item.icon className="h-5 w-5 text-blue-600" /></div>
                  <div>
                    <CardTitle className="text-base">{item.title}</CardTitle>
                    <CardDescription className="text-sm">{item.description}</CardDescription>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400" />
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
