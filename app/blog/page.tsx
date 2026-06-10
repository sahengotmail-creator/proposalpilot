import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";

const articles = [
  {
    title: "How to Write a Winning Freelance Proposal in 2025",
    description: "Learn the proven framework that top freelancers use to close more clients.",
    date: "June 1, 2025",
    category: "Proposals",
    readTime: "8 min read",
  },
  {
    title: "The Perfect Proposal Structure: Scope, Pricing & Contract",
    description: "Break down the three sections every winning proposal must have.",
    date: "May 28, 2025",
    category: "Strategy",
    readTime: "6 min read",
  },
  {
    title: "Why 3-Tier Pricing Closes More Deals Than Single Quotes",
    description: "Psychology-backed pricing strategy that gives clients choice and boosts your average deal size.",
    date: "May 20, 2025",
    category: "Pricing",
    readTime: "5 min read",
  },
  {
    title: "How to Follow Up on Proposals Without Being Annoying",
    description: "The perfect follow-up sequence that keeps you top of mind without pushing clients away.",
    date: "May 15, 2025",
    category: "Sales",
    readTime: "5 min read",
  },
  {
    title: "Agency Proposal Templates: What Works in 2025",
    description: "Steal the agency proposal templates that are winning projects right now.",
    date: "May 10, 2025",
    category: "Templates",
    readTime: "7 min read",
  },
  {
    title: "From 20% to 60%: How One Freelancer Doubled Their Win Rate",
    description: "A case study on how improving proposal quality transformed a freelance business.",
    date: "May 5, 2025",
    category: "Case Study",
    readTime: "10 min read",
  },
];

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold mb-3">Blog</h1>
          <p className="text-gray-500 mb-10">Tips, strategies, and resources for winning more clients with better proposals.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {articles.map((a) => (
              <Card key={a.title} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">{a.category}</span>
                    <span className="text-xs text-gray-400">{a.readTime}</span>
                  </div>
                  <CardTitle className="text-base leading-snug">{a.title}</CardTitle>
                  <CardDescription>{a.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-gray-400">{a.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
