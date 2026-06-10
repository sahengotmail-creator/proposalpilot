import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CheckCircle, Zap } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing – ProposalPilot",
  description: "Simple, transparent pricing. Start free, upgrade when you're ready.",
};

const plans = [
  {
    name: "Starter",
    price: 29,
    description: "Perfect for freelancers getting started",
    features: [
      "10 proposals/month",
      "20 AI generations/month",
      "PDF export",
      "5 custom templates",
      "Shareable proposal links",
      "Email support",
    ],
    cta: "Start Starter",
    highlighted: false,
  },
  {
    name: "Pro",
    price: 59,
    description: "For growing agencies and consultants",
    features: [
      "50 proposals/month",
      "Unlimited AI generations",
      "PDF export",
      "Unlimited templates",
      "Custom branding",
      "Analytics dashboard",
      "Priority support",
    ],
    cta: "Start Pro",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Agency",
    price: 99,
    description: "For agencies with high volume",
    features: [
      "Unlimited proposals",
      "Unlimited AI generations",
      "PDF export",
      "Unlimited templates",
      "White label / custom branding",
      "Advanced analytics",
      "Team members (up to 10)",
      "Priority support",
      "Custom contract templates",
    ],
    cta: "Start Agency",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <section className="py-20 px-4 text-center bg-gradient-to-b from-blue-50 to-white">
          <div className="container mx-auto max-w-4xl">
            <h1 className="text-4xl font-bold mb-4">Simple, transparent pricing</h1>
            <p className="text-xl text-gray-600 mb-4">
              Start with a 14-day free trial. No credit card required.
            </p>
            <p className="text-sm text-gray-500">
              All plans include a 14-day money-back guarantee.
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-3 gap-8">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-xl p-8 border ${
                    plan.highlighted
                      ? "border-blue-600 shadow-lg shadow-blue-100 bg-white ring-2 ring-blue-600"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  {plan.badge && (
                    <span className="inline-block bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
                      {plan.badge}
                    </span>
                  )}
                  <h2 className="text-2xl font-bold mb-1">{plan.name}</h2>
                  <p className="text-gray-500 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-bold">${plan.price}</span>
                    <span className="text-gray-500">/month</span>
                  </div>
                  <Button
                    asChild
                    className="w-full mb-8"
                    variant={plan.highlighted ? "default" : "outline"}
                  >
                    <Link href="/auth/signup">{plan.cta}</Link>
                  </Button>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-gray-500 text-sm">
                Want to try before buying?{" "}
                <Link href="/auth/signup" className="text-blue-600 hover:underline font-medium">
                  Start your 14-day free trial
                </Link>{" "}
                — no credit card needed.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-center mb-12">Frequently asked questions</h2>
            <div className="space-y-6">
              {[
                {
                  q: "What happens after my free trial?",
                  a: "After 14 days, you'll need to choose a plan to continue creating proposals. Your data is always safe — you can export everything anytime.",
                },
                {
                  q: "Can I change plans anytime?",
                  a: "Yes! You can upgrade or downgrade at any time. Changes take effect immediately, and we'll prorate any billing differences.",
                },
                {
                  q: "Is there a money-back guarantee?",
                  a: "Yes, we offer a 14-day money-back guarantee for all paid plans. No questions asked.",
                },
                {
                  q: "What AI model powers ProposalPilot?",
                  a: "We use OpenAI's GPT-4o-mini to generate proposals. It's fast, accurate, and produces professional-quality content.",
                },
                {
                  q: "Can my clients view proposals without an account?",
                  a: "Yes! You can share a public link with clients. They can view the proposal without signing up for anything.",
                },
              ].map((item) => (
                <div key={item.q} className="border-b pb-6">
                  <h3 className="font-semibold mb-2">{item.q}</h3>
                  <p className="text-gray-600 text-sm">{item.a}</p>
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
