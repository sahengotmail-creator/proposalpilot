import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-16 px-4">
        <div className="container mx-auto max-w-3xl prose prose-gray">
          <h1>Privacy Policy</h1>
          <p className="text-gray-500">Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>

          <h2>1. Information We Collect</h2>
          <p>We collect information you provide directly to us (name, email, company), usage data, and information from third-party OAuth providers if you choose to sign in with Google.</p>

          <h2>2. How We Use Your Information</h2>
          <p>We use your information to provide and improve our services, send transactional emails, and comply with legal obligations. We do not sell your personal data.</p>

          <h2>3. Data Storage</h2>
          <p>Your data is stored securely on servers in the United States. We use industry-standard encryption and security measures to protect your data.</p>

          <h2>4. AI Processing</h2>
          <p>Proposal content you create is sent to OpenAI for processing. OpenAI's privacy policy applies to this data. We do not use your proposal data to train AI models.</p>

          <h2>5. Cookies</h2>
          <p>We use cookies for authentication and analytics. You can control cookies through your browser settings.</p>

          <h2>6. Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal data. Contact us at <a href="mailto:privacy@proposalpilot.com">privacy@proposalpilot.com</a> to exercise these rights.</p>

          <h2>7. Contact</h2>
          <p>Privacy-related questions: <a href="mailto:privacy@proposalpilot.com">privacy@proposalpilot.com</a></p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
