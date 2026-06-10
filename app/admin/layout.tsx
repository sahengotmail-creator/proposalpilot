import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import Link from "next/link";
import { Zap, Users, LayoutDashboard, FileText } from "lucide-react";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== "ADMIN") redirect("/dashboard");

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-56 border-r bg-gray-900 min-h-screen text-gray-300">
        <div className="p-4 border-b border-gray-700">
          <Link href="/admin" className="flex items-center gap-2 font-bold text-white">
            <Zap className="h-5 w-5 text-blue-400" /> Admin
          </Link>
        </div>
        <nav className="p-3">
          {[
            { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
            { href: "/admin/users", label: "Users", icon: Users },
            { href: "/admin/proposals", label: "Proposals", icon: FileText },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-gray-800 mb-1">
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
