import Link from "next/link";
import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import {
  Zap,
  Target,
  Users,
  FileText,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn what ProposalPilot is, who it is for, and why we built it.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-20 px-4 bg-gradient-to-b from-blue-50 to-white text-center">
          <div className="container mx-auto max-w-3xl">
            <div className="inline-flex items-center gap-2 text-blue-600 font-semibold mb-4">
              <Zap className="h-5 w-5" />
              About ProposalPilot
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Stop writing proposals.{" "}
              <span className="text-blue-600">Start winning clients.</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              ProposalPilot is an AI-powered proposal generator built for
              agencies, freelancers, and consultants who want to close deals
              faster without spending hours on paperwork.
            </p>
          </div>
        </section>

        {/* What is it */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">What is ProposalPilot?</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  ProposalPilot is a web app that turns your project notes into
                  a complete, professional proposal in under two minutes.
                  Answer a short questionnaire about your client and project,
                  and the AI generates a full scope of work, tiered pricing
                  packages, and contract terms — ready to send.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  No more blank-page paralysis. No more copying old proposals
                  and forgetting to update the client name. Just answer the
                  questions, review, and send.
                </p>
              </div>
              <div className="space-y-4">
                {[
                  {
                    icon: FileText,
                    title: "Complete proposals in minutes",
                    desc: "Executive summary, scope of work, pricing, and contract terms — all generated for you.",
                  },
                  {
                    icon: Target,
                    title: "Tailored to each client",
                    desc: "The AI uses your project description to write something specific, not a generic template.",
                  },
                  {
                    icon: Users,
                    title: "Built for service businesses",
                    desc: "Designed for agencies, freelancers, and consultants who send proposals regularly.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="shrink-0 w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <item.icon className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Who is it for */}
        <section className="py-20 px-4 bg-gray-50">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Who is ProposalPilot for?</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                If you sell services and send proposals to clients, ProposalPilot
                was built for you.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Freelancers",
                  items: [
                    "Web & app developers",
                    "Designers & illustrators",
                    "Copywriters & content creators",
                    "Photographers & videographers",
                  ],
                },
                {
                  title: "Agencies",
                  items: [
                    "Digital marketing agencies",
                    "Design & branding studios",
                    "Software development shops",
                    "PR & communications firms",
                  ],
                },
                {
                  title: "Consultants",
                  items: [
                    "Business & strategy consultants",
                    "SEO & growth advisors",
                    "HR & people consultants",
                    "Financial & operations advisors",
                  ],
                },
              ].map((group) => (
                <div
                  key={group.title}
                  className="bg-white rounded-xl border p-6"
                >
                  <h3 className="font-semibold text-lg mb-4">{group.title}</h3>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why we built it */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-6">Why we built this</h2>
            <p className="text-gray-600 mb-4 leading-relaxed text-lg">
              Proposals are one of the most time-consuming parts of running a
              service business — yet they&apos;re also one of the most
              important. A well-written proposal builds trust, sets clear
              expectations, and protects both parties.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              We built ProposalPilot to remove the friction. With AI doing the
              first draft, you spend your time reviewing and customizing instead
              of writing from scratch. The result: more proposals sent, faster
              responses, and more deals closed.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-blue-600 text-white">
          <div className="container mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold mb-4">
              Try it right now — no signup needed
            </h2>
            <p className="text-blue-100 mb-8">
              See how ProposalPilot works by creating a sample proposal in under
              two minutes. No account required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-base px-8">
                <Link href="/demo">
                  Try the demo <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-base px-8 text-white border-white hover:bg-blue-700"
              >
                <Link href="/auth/signup">Create a free account</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
