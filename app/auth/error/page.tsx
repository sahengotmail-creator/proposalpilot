"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Zap, AlertCircle } from "lucide-react";
export default function AuthErrorPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <Link href="/" className="inline-flex items-center gap-2 font-bold text-xl mb-6"><Zap className="h-6 w-6 text-blue-600"/>ProposalPilot</Link>
        <div className="bg-white rounded-xl border p-8 shadow-sm max-w-sm">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-xl font-bold mb-2">Authentication Error</h1>
          <p className="text-gray-500 text-sm mb-6">Something went wrong during sign in. Please try again.</p>
          <Button asChild className="w-full"><Link href="/auth/signin">Try again</Link></Button>
        </div>
      </div>
    </div>
  );
}
