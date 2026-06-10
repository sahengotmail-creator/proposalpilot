import Link from "next/link";
import { Zap, Mail } from "lucide-react";
export default function VerifyRequestPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <Link href="/" className="inline-flex items-center gap-2 font-bold text-xl mb-6"><Zap className="h-6 w-6 text-blue-600"/>ProposalPilot</Link>
        <div className="bg-white rounded-xl border p-8 shadow-sm max-w-sm">
          <Mail className="h-12 w-12 text-blue-500 mx-auto mb-4" />
          <h1 className="text-xl font-bold mb-2">Check your email</h1>
          <p className="text-gray-500 text-sm">A sign-in link has been sent to your email address. Click the link to complete sign in.</p>
        </div>
      </div>
    </div>
  );
}
