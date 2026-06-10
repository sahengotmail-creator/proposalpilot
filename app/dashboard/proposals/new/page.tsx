"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, ArrowRight, Sparkles, Loader2, CheckCircle } from "lucide-react";

const PROJECT_TYPES = [
  "Web Design", "Web Development", "Mobile App", "Branding & Identity",
  "Digital Marketing", "SEO", "Content Strategy", "Consulting",
  "Social Media Management", "Video Production", "Photography",
  "Copywriting", "UX/UI Design", "E-commerce", "Other",
];

const BUDGET_RANGES = [
  "Under $1,000", "$1,000 – $5,000", "$5,000 – $10,000",
  "$10,000 – $25,000", "$25,000 – $50,000", "$50,000+", "Negotiable",
];

const TIMELINE_OPTIONS = [
  "ASAP", "1–2 weeks", "1 month", "2–3 months", "3–6 months", "6+ months", "Flexible",
];

const STEPS = ["Client Info", "Project Details", "Generate", "Review"];

export default function NewProposalPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [generatedProposal, setGeneratedProposal] = useState<any>(null);

  const [form, setForm] = useState({
    title: "",
    clientName: "",
    clientEmail: "",
    clientCompany: "",
    projectType: "",
    budget: "",
    timeline: "",
    description: "",
    goals: "",
    deliverables: "",
  });

  const update = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }));

  const generateProposal = async () => {
    setGenerating(true);
    try {
      const res = await fetch("/api/proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create proposal");

      // Now generate AI content
      const genRes = await fetch(`/api/proposals/${data.id}/ai-generate`, {
        method: "POST",
      });
      const genData = await genRes.json();
      if (!genRes.ok) throw new Error(genData.error || "Failed to generate content");

      setGeneratedProposal({ id: data.id, ...genData });
      setStep(3);
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!generatedProposal) return;
    setSaving(true);
    router.push(`/dashboard/proposals/${generatedProposal.id}`);
  };

  const canProceedStep0 = form.clientName && form.title;
  const canProceedStep1 = form.description;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </Button>
        <h1 className="text-2xl font-bold">New Proposal</h1>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between text-sm mb-2">
          {STEPS.map((s, i) => (
            <span key={s} className={i <= step ? "text-blue-600 font-medium" : "text-gray-400"}>{s}</span>
          ))}
        </div>
        <Progress value={((step + 1) / STEPS.length) * 100} />
      </div>

      {/* Step 0: Client Info */}
      {step === 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Client Information</CardTitle>
            <CardDescription>Who is this proposal for?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Proposal Title *</Label>
              <Input value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="e.g. Website Redesign for Acme Corp" className="mt-1" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Client Name *</Label>
                <Input value={form.clientName} onChange={(e) => update("clientName", e.target.value)} placeholder="John Smith" className="mt-1" />
              </div>
              <div>
                <Label>Client Email</Label>
                <Input type="email" value={form.clientEmail} onChange={(e) => update("clientEmail", e.target.value)} placeholder="john@company.com" className="mt-1" />
              </div>
            </div>
            <div>
              <Label>Company</Label>
              <Input value={form.clientCompany} onChange={(e) => update("clientCompany", e.target.value)} placeholder="Acme Corporation" className="mt-1" />
            </div>
            <Button onClick={() => setStep(1)} disabled={!canProceedStep0} className="w-full">
              Next <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 1: Project Details */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Project Details</CardTitle>
            <CardDescription>Tell the AI about the project</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Project Type</Label>
                <Select value={form.projectType} onValueChange={(v) => update("projectType", v)}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    {PROJECT_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Budget Range</Label>
                <Select value={form.budget} onValueChange={(v) => update("budget", v)}>
                  <SelectTrigger className="mt-1"><SelectValue placeholder="Select budget" /></SelectTrigger>
                  <SelectContent>
                    {BUDGET_RANGES.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Timeline</Label>
              <Select value={form.timeline} onValueChange={(v) => update("timeline", v)}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="Select timeline" /></SelectTrigger>
                <SelectContent>
                  {TIMELINE_OPTIONS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Project Description *</Label>
              <Textarea
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                placeholder="Describe the project in detail. What needs to be built or done?"
                rows={4}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Goals & Success Criteria</Label>
              <Textarea
                value={form.goals}
                onChange={(e) => update("goals", e.target.value)}
                placeholder="What does success look like for this project?"
                rows={2}
                className="mt-1"
              />
            </div>
            <div>
              <Label>Key Deliverables</Label>
              <Textarea
                value={form.deliverables}
                onChange={(e) => update("deliverables", e.target.value)}
                placeholder="List the main things you'll deliver"
                rows={2}
                className="mt-1"
              />
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(0)} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button onClick={() => setStep(2)} disabled={!canProceedStep1} className="flex-1">
                Next <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Generate */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Generate with AI</CardTitle>
            <CardDescription>
              ProposalPilot will generate a complete proposal including scope of work, pricing packages, and contract terms.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg bg-blue-50 p-4 space-y-2">
              <p className="text-sm font-medium text-blue-900">Ready to generate:</p>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>✓ Executive summary</li>
                <li>✓ Scope of work with phases</li>
                <li>✓ 3 pricing packages</li>
                <li>✓ Contract terms</li>
                <li>✓ Project timeline</li>
              </ul>
            </div>
            <div className="text-sm text-gray-600 bg-gray-50 rounded-lg p-4">
              <strong>Project:</strong> {form.title}<br />
              <strong>Client:</strong> {form.clientName} {form.clientCompany ? `(${form.clientCompany})` : ""}<br />
              {form.budget && <><strong>Budget:</strong> {form.budget}<br /></>}
              {form.projectType && <><strong>Type:</strong> {form.projectType}</>}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1" disabled={generating}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button onClick={generateProposal} className="flex-1" disabled={generating}>
                {generating ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                ) : (
                  <><Sparkles className="mr-2 h-4 w-4" /> Generate Proposal</>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Review */}
      {step === 3 && generatedProposal && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              Proposal Generated!
            </CardTitle>
            <CardDescription>Your proposal is ready. Open it to review and customize.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-green-50 border border-green-200 p-4">
              <p className="text-green-800 font-medium">✓ Executive summary written</p>
              <p className="text-green-800">✓ Scope of work with 3 phases</p>
              <p className="text-green-800">✓ 3 pricing packages generated</p>
              <p className="text-green-800">✓ Contract terms included</p>
            </div>
            <Button onClick={handleSave} className="w-full" disabled={saving}>
              {saving ? "Opening..." : "Open & Customize Proposal →"}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
