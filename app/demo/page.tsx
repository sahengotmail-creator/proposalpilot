"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Loader2,
  CheckCircle,
  Zap,
} from "lucide-react";
import type { GeneratedProposal } from "@/lib/openai";

const PROJECT_TYPES = [
  "Web Design",
  "Web Development",
  "Mobile App",
  "Branding & Identity",
  "Digital Marketing",
  "SEO",
  "Content Strategy",
  "Consulting",
  "Social Media Management",
  "Video Production",
  "Photography",
  "Copywriting",
  "UX/UI Design",
  "E-commerce",
  "Other",
];

const BUDGET_RANGES = [
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000+",
  "Negotiable",
];

const TIMELINE_OPTIONS = [
  "ASAP",
  "1–2 weeks",
  "1 month",
  "2–3 months",
  "3–6 months",
  "6+ months",
  "Flexible",
];

const TONE_OPTIONS = [
  "Professional & formal",
  "Friendly & conversational",
  "Bold & confident",
  "Technical & detailed",
];

const STEPS = ["Client Info", "Project Details", "Review & Generate", "Proposal"];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function DemoPage() {
  const [step, setStep] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [proposal, setProposal] = useState<GeneratedProposal | null>(null);

  const [form, setForm] = useState({
    clientName: "",
    clientEmail: "",
    clientCompany: "",
    projectType: "",
    budget: "",
    timeline: "",
    tone: "",
    description: "",
    goals: "",
    deliverables: "",
    additionalNotes: "",
  });

  const update = (field: string, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const canProceedStep0 = form.clientName.trim().length > 0;
  const canProceedStep1 = form.description.trim().length > 0;

  const generate = async () => {
    setGenerating(true);
    setError("");
    try {
      const res = await fetch("/api/demo/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName: form.clientName,
          clientCompany: form.clientCompany,
          projectType: form.projectType,
          description: form.description,
          goals: form.goals,
          budget: form.budget,
          timeline: form.timeline,
          deliverables: form.deliverables,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate");
      setProposal(data);
      setStep(3);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top nav */}
      <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Zap className="h-6 w-6 text-blue-600" />
            <span>ProposalPilot</span>
          </Link>
          <Badge variant="secondary">Demo Mode</Badge>
        </div>
      </nav>

      <div className="container mx-auto max-w-2xl px-4 py-10">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Create a Proposal</h1>
          <p className="text-gray-500">
            Answer a few questions and get a complete proposal in seconds — no
            account needed.
          </p>
        </div>

        {/* Progress */}
        {step < 3 && (
          <div className="mb-8">
            <div className="flex justify-between text-sm mb-2">
              {STEPS.slice(0, 3).map((s, i) => (
                <span
                  key={s}
                  className={
                    i <= step ? "text-blue-600 font-medium" : "text-gray-400"
                  }
                >
                  {s}
                </span>
              ))}
            </div>
            <Progress value={((step + 1) / 3) * 100} />
          </div>
        )}

        {/* Step 0: Client Info */}
        {step === 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Client Information</CardTitle>
              <CardDescription>Who is this proposal for?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>
                  Client Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  value={form.clientName}
                  onChange={(e) => update("clientName", e.target.value)}
                  placeholder="e.g. John Smith"
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Company</Label>
                <Input
                  value={form.clientCompany}
                  onChange={(e) => update("clientCompany", e.target.value)}
                  placeholder="e.g. Acme Corporation"
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Client Email</Label>
                <Input
                  type="email"
                  value={form.clientEmail}
                  onChange={(e) => update("clientEmail", e.target.value)}
                  placeholder="john@example.com"
                  className="mt-1"
                />
              </div>
              <Button
                onClick={() => setStep(1)}
                disabled={!canProceedStep0}
                className="w-full"
              >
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
              <CardDescription>
                Tell us about the project you&apos;re proposing
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Project Type</Label>
                  <Select
                    value={form.projectType}
                    onValueChange={(v) => update("projectType", v)}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {PROJECT_TYPES.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Budget Range</Label>
                  <Select
                    value={form.budget}
                    onValueChange={(v) => update("budget", v)}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent>
                      {BUDGET_RANGES.map((b) => (
                        <SelectItem key={b} value={b}>
                          {b}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Timeline</Label>
                <Select
                  value={form.timeline}
                  onValueChange={(v) => update("timeline", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    {TIMELINE_OPTIONS.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Tone</Label>
                <Select
                  value={form.tone}
                  onValueChange={(v) => update("tone", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select tone" />
                  </SelectTrigger>
                  <SelectContent>
                    {TONE_OPTIONS.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>
                  Project Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  value={form.description}
                  onChange={(e) => update("description", e.target.value)}
                  placeholder="Describe what needs to be built or done. Include key context about the client's business and project goals."
                  rows={4}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Goals &amp; Success Criteria</Label>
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
                  placeholder="List the main things you'll deliver (one per line)"
                  rows={2}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Additional Notes</Label>
                <Textarea
                  value={form.additionalNotes}
                  onChange={(e) => update("additionalNotes", e.target.value)}
                  placeholder="Anything else relevant — assumptions, constraints, special requirements"
                  rows={2}
                  className="mt-1"
                />
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(0)}
                  className="flex-1"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={() => setStep(2)}
                  disabled={!canProceedStep1}
                  className="flex-1"
                >
                  Next <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Review & Generate */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Ready to Generate</CardTitle>
              <CardDescription>
                ProposalPilot will create a complete proposal based on your
                inputs.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-lg bg-blue-50 p-4 space-y-1">
                <p className="text-sm font-medium text-blue-900 mb-2">
                  Your proposal will include:
                </p>
                {[
                  "Executive summary",
                  "Scope of work with project phases",
                  "3 pricing packages",
                  "Contract terms",
                  "Project timeline & milestones",
                ].map((item) => (
                  <p key={item} className="text-sm text-blue-700">
                    ✓ {item}
                  </p>
                ))}
              </div>

              <div className="rounded-lg bg-gray-50 p-4 text-sm space-y-1">
                <p>
                  <strong>Client:</strong> {form.clientName}
                  {form.clientCompany ? ` (${form.clientCompany})` : ""}
                </p>
                {form.projectType && (
                  <p>
                    <strong>Type:</strong> {form.projectType}
                  </p>
                )}
                {form.budget && (
                  <p>
                    <strong>Budget:</strong> {form.budget}
                  </p>
                )}
                {form.timeline && (
                  <p>
                    <strong>Timeline:</strong> {form.timeline}
                  </p>
                )}
              </div>

              {error && (
                <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep(1)}
                  className="flex-1"
                  disabled={generating}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={generate}
                  className="flex-1"
                  disabled={generating}
                >
                  {generating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                      Generating…
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" /> Generate Proposal
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Generated Proposal */}
        {step === 3 && proposal && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">
                  Proposal for {form.clientName}
                  {form.clientCompany ? ` · ${form.clientCompany}` : ""}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Generated with ProposalPilot
                  {form.projectType ? ` · ${form.projectType}` : ""}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setProposal(null);
                  setStep(0);
                  setForm({
                    clientName: "",
                    clientEmail: "",
                    clientCompany: "",
                    projectType: "",
                    budget: "",
                    timeline: "",
                    tone: "",
                    description: "",
                    goals: "",
                    deliverables: "",
                    additionalNotes: "",
                  });
                }}
              >
                Start over
              </Button>
            </div>

            <div className="rounded-lg bg-green-50 border border-green-200 p-4">
              <div className="flex items-center gap-2 text-green-800 font-medium mb-2">
                <CheckCircle className="h-5 w-5" /> Proposal generated
                successfully!
              </div>
              <p className="text-sm text-green-700">
                This is a demo — sign up to save proposals, share them with
                clients, and export to PDF.
              </p>
            </div>

            <Tabs defaultValue="overview">
              <TabsList className="w-full">
                <TabsTrigger value="overview" className="flex-1">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="scope" className="flex-1">
                  Scope
                </TabsTrigger>
                <TabsTrigger value="pricing" className="flex-1">
                  Pricing
                </TabsTrigger>
                <TabsTrigger value="contract" className="flex-1">
                  Contract
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                <Card>
                  <CardHeader>
                    <CardTitle>Executive Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <p className="text-gray-700 leading-relaxed">
                      {proposal.executiveSummary}
                    </p>
                    {proposal.timeline?.milestones?.length > 0 && (
                      <div>
                        <h3 className="font-semibold mb-3">
                          Timeline &amp; Milestones
                        </h3>
                        <div className="space-y-2">
                          {proposal.timeline.milestones.map(
                            (m: any, i: number) => (
                              <div key={i} className="flex gap-4 text-sm">
                                <span className="text-gray-400 w-16 shrink-0">
                                  {m.date}
                                </span>
                                <div>
                                  <span className="font-medium">{m.name}</span>
                                  <span className="text-gray-500 ml-2">
                                    — {m.description}
                                  </span>
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="scope">
                <Card>
                  <CardHeader>
                    <CardTitle>Scope of Work</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {proposal.scopeOfWork?.overview && (
                      <p className="text-gray-700">
                        {proposal.scopeOfWork.overview}
                      </p>
                    )}
                    {proposal.scopeOfWork?.phases?.map(
                      (phase: any, i: number) => (
                        <div key={i} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold">{phase.name}</h3>
                            <Badge variant="secondary">{phase.duration}</Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">
                            {phase.description}
                          </p>
                          <ul className="space-y-1">
                            {phase.deliverables?.map(
                              (d: string, j: number) => (
                                <li
                                  key={j}
                                  className="flex items-start gap-2 text-sm"
                                >
                                  <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                                  {d}
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      )
                    )}
                    {proposal.scopeOfWork?.exclusions?.length > 0 && (
                      <div>
                        <h3 className="font-semibold mb-2">Not Included</h3>
                        <ul className="space-y-1">
                          {proposal.scopeOfWork.exclusions.map(
                            (e: string, i: number) => (
                              <li key={i} className="text-sm text-gray-500">
                                • {e}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="pricing">
                <Card>
                  <CardHeader>
                    <CardTitle>Pricing Packages</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      {proposal.pricing?.packages?.map(
                        (pkg: any, i: number) => (
                          <div
                            key={i}
                            className={`rounded-lg border p-4 ${
                              pkg.recommended
                                ? "border-blue-600 bg-blue-50 ring-2 ring-blue-600"
                                : ""
                            }`}
                          >
                            {pkg.recommended && (
                              <Badge className="mb-2">Recommended</Badge>
                            )}
                            <h3 className="font-semibold text-lg">
                              {pkg.name}
                            </h3>
                            <p className="text-2xl font-bold my-2">
                              {formatCurrency(pkg.price)}
                            </p>
                            <p className="text-sm text-gray-500 mb-3">
                              {pkg.description}
                            </p>
                            <ul className="space-y-1">
                              {pkg.features?.map((f: string, j: number) => (
                                <li
                                  key={j}
                                  className="flex items-start gap-2 text-sm"
                                >
                                  <CheckCircle className="h-3 w-3 text-green-500 mt-1 shrink-0" />
                                  {f}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )
                      )}
                    </div>
                    {proposal.pricing?.notes && (
                      <p className="text-sm text-gray-500">
                        {proposal.pricing.notes}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="contract">
                <Card>
                  <CardHeader>
                    <CardTitle>Contract Terms</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      {
                        label: "Payment Terms",
                        value: proposal.contract?.paymentTerms,
                      },
                      {
                        label: "Revisions",
                        value: proposal.contract?.revisions,
                      },
                      {
                        label: "Intellectual Property",
                        value: proposal.contract?.intellectualProperty,
                      },
                      {
                        label: "Confidentiality",
                        value: proposal.contract?.confidentiality,
                      },
                      {
                        label: "Termination",
                        value: proposal.contract?.termination,
                      },
                    ]
                      .filter((item) => item.value)
                      .map((item) => (
                        <div key={item.label} className="border-b pb-4">
                          <h3 className="font-semibold text-sm mb-1">
                            {item.label}
                          </h3>
                          <p className="text-sm text-gray-700">{item.value}</p>
                        </div>
                      ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <div className="rounded-lg border bg-white p-6 text-center">
              <h3 className="font-bold text-lg mb-2">
                Want to save, share &amp; export this proposal?
              </h3>
              <p className="text-gray-500 text-sm mb-4">
                Sign up free to save proposals, send them to clients, track
                views, and export to PDF.
              </p>
              <Button asChild>
                <Link href="/auth/signup">Get started free →</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
