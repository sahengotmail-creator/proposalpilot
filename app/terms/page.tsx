import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-16 px-4">
        <div className="container mx-auto max-w-3xl prose prose-gray">
          <h1>Terms of Service</h1>
          <p className="text-gray-500">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>

          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using ProposalPilot ("Service"), you accept and agree to be bound by the terms and provisions of this agreement.</p>

          <h2>2. Use License</h2>
          <p>Permission is granted to temporarily use ProposalPilot for personal, non-commercial transitory purposes. This license shall automatically terminate if you violate any of these restrictions.</p>

          <h2>3. Subscription and Payment</h2>
          <p>ProposalPilot offers subscription-based plans. Fees are billed in advance on a monthly basis. You may cancel your subscription at any time. Refunds are provided within 14 days of purchase if requested.</p>

          <h2>4. AI-Generated Content</h2>
          <p>ProposalPilot uses AI to generate proposal content. You are responsible for reviewing and approving all AI-generated content before sending it to clients. We make no warranties about the accuracy or completeness of AI-generated content.</p>

          <h2>5. Limitation of Liability</h2>
          <p>ProposalPilot shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.</p>

          <h2>6. Privacy</h2>
          <p>Your use of ProposalPilot is also governed by our Privacy Policy, which is incorporated into these Terms.</p>

          <h2>7. Contact</h2>
          <p>Questions about these Terms should be sent to: <a href="mailto:legal@proposalpilot.com">legal@proposalpilot.com</a></p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
