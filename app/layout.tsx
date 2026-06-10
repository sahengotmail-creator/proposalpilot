import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SessionProvider } from "@/components/layout/session-provider";

export const metadata: Metadata = {
  title: {
    default: "ProposalPilot – AI Proposal Generator for Agencies & Freelancers",
    template: "%s | ProposalPilot",
  },
  description:
    "Create professional, client-ready proposals in minutes using AI. ProposalPilot helps agencies, freelancers, and consultants win more clients faster.",
  keywords: [
    "proposal generator",
    "AI proposals",
    "freelance proposal",
    "agency proposals",
    "business proposals",
    "scope of work",
    "client proposals",
  ],
  authors: [{ name: "ProposalPilot" }],
  creator: "ProposalPilot",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXTAUTH_URL || "https://proposalpilot.com",
    title: "ProposalPilot – AI Proposal Generator",
    description:
      "Create professional proposals in minutes. Win more clients with AI-powered scope of work, pricing, and contracts.",
    siteName: "ProposalPilot",
  },
  twitter: {
    card: "summary_large_image",
    title: "ProposalPilot – AI Proposal Generator",
    description:
      "Create professional proposals in minutes. Win more clients with AI.",
    creator: "@proposalpilot",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <SessionProvider>
          {children}
          <Toaster />
        </SessionProvider>
      </body>
    </html>
  );
}
