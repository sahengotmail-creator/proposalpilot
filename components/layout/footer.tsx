import Link from "next/link";
import { Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-3">
              <Zap className="h-5 w-5 text-blue-600" />
              ProposalPilot
            </Link>
            <p className="text-sm text-gray-500">
              AI-powered proposal generation for agencies, freelancers, and consultants.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-sm mb-3">Product</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link href="/pricing" className="hover:text-gray-900">Pricing</Link></li>
              <li><Link href="/blog" className="hover:text-gray-900">Blog</Link></li>
              <li><Link href="/auth/signup" className="hover:text-gray-900">Get Started</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-sm mb-3">Company</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link href="/terms" className="hover:text-gray-900">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-gray-900">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-sm mb-3">Support</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="mailto:support@proposalpilot.com" className="hover:text-gray-900">support@proposalpilot.com</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-sm text-gray-500 text-center">
          © {new Date().getFullYear()} ProposalPilot. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
