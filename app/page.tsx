import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import {
  Zap, FileText, DollarSign, Shield, Share2, BarChart3,
  CheckCircle, ArrowRight, Star
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-20 md:py-32 px-4 text-center bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto max-w-4xl">
            <Badge variant="secondary" className="mb-6">
              🚀 14-day free trial — no credit card required
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Turn Your Expertise Into{" "}
              <span className="text-blue-600">Winning Proposals</span>{" "}
              in Minutes
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              ProposalPilot uses AI to generate professional scope of work, pricing packages,
              and contracts — so you can stop writing and start closing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="text-base px-8">
                <Link href="/auth/signup">
                  Start for free <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base px-8">
                <Link href="/pricing">See pricing</Link>
              </Button>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Trusted by 500+ agencies and freelancers
            </p>
          </div>
        </section>

        {/* Social proof */}
        <section className="py-12 px-4 border-y bg-white">
          <div className="container mx-auto max-w-4xl text-center">
            <p className="text-sm text-gray-500 mb-6 uppercase tracking-wide font-semibold">
              Used by professionals at
            </p>
            <div className="flex flex-wrap justify-center gap-8 items-center text-gray-400 font-semibold text-lg">
              <span>Design Studio Co.</span>
              <span>•</span>
              <span>Dev Agency</span>
              <span>•</span>
              <span>Marketing Pros</span>
              <span>•</span>
              <span>Consultant Group</span>
              <span>•</span>
              <span>Creative Lab</span>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Everything you need to win clients</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                ProposalPilot handles the writing so you can focus on what you do best.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: "AI Proposal Generation",
                  description: "Generate a complete, professional proposal in under 2 minutes. Just describe the project and let AI do the writing.",
                  color: "text-yellow-500",
                },
                {
                  icon: FileText,
                  title: "Scope of Work",
                  description: "Detailed, phase-by-phase scope of work with deliverables and timelines. No more staring at a blank page.",
                  color: "text-blue-500",
                },
                {
                  icon: DollarSign,
                  title: "Pricing Packages",
                  description: "Generate 3-tier pricing packages that match your client's budget. Close deals faster with clear options.",
                  color: "text-green-500",
                },
                {
                  icon: Shield,
                  title: "Contract Generation",
                  description: "Professional contract terms, payment schedules, and IP ownership — protecting you and your client.",
                  color: "text-purple-500",
                },
                {
                  icon: Share2,
                  title: "Shareable Links",
                  description: "Share a beautiful, branded proposal link with your client. Track when they view it in real time.",
                  color: "text-pink-500",
                },
                {
                  icon: BarChart3,
                  title: "Analytics",
                  description: "Know exactly when clients view your proposals. Follow up at the perfect moment to close the deal.",
                  color: "text-orange-500",
                },
              ].map((feature) => (
                <div key={feature.title} className="p-6 rounded-xl border bg-white hover:shadow-md transition-shadow">
                  <feature.icon className={`h-10 w-10 ${feature.color} mb-4`} />
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 px-4 bg-gray-50">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">From signup to sent proposal in 5 minutes</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: "1",
                  title: "Describe your project",
                  description: "Enter the client name, project type, and a brief description. That's all the AI needs.",
                },
                {
                  step: "2",
                  title: "AI generates your proposal",
                  description: "Our AI writes a complete scope of work, pricing packages, and contract terms in seconds.",
                },
                {
                  step: "3",
                  title: "Share and close",
                  description: "Customize if needed, then share via link or export to PDF. Get notified when clients view it.",
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">What our customers say</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Sarah M.",
                  role: "Freelance Designer",
                  avatar: "SM",
                  quote: "I used to spend 3+ hours on every proposal. Now I'm done in 10 minutes and my win rate has gone up. ProposalPilot is a game changer.",
                },
                {
                  name: "James K.",
                  role: "Digital Marketing Agency",
                  avatar: "JK",
                  quote: "The AI-generated pricing packages have completely transformed how we pitch. Clients love having 3 clear tiers to choose from.",
                },
                {
                  name: "Lisa T.",
                  role: "Management Consultant",
                  avatar: "LT",
                  quote: "Professional proposals, every time. The contract templates alone are worth 10x the subscription price. Highly recommend.",
                },
              ].map((t) => (
                <div key={t.name} className="p-6 rounded-xl border bg-white">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4 text-sm leading-relaxed">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm flex items-center justify-center">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing teaser */}
        <section className="py-20 px-4 bg-blue-600 text-white">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Start winning more clients today</h2>
            <p className="text-blue-100 mb-8">
              14-day free trial. No credit card required. Cancel anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-base px-8">
                <Link href="/auth/signup">
                  Start free trial <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base px-8 text-white border-white hover:bg-blue-700">
                <Link href="/pricing">See all plans</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-blue-100 text-sm">
              {["14-day free trial", "No credit card needed", "Cancel anytime", "Instant setup"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
