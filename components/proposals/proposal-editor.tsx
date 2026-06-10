"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft, Share2, Download, Sparkles, Eye, CheckCircle,
  Send, Loader2, Copy, ExternalLink
} from "lucide-react";
import { getStatusColor, getStatusLabel, formatDate, formatCurrency } from "@/lib/utils";
import { canExportPDF, canUseShareLinks } from "@/lib/feature-flags";

interface Props {
  proposal: any;
  subscription: any;
}

export function ProposalEditor({ proposal: initial, subscription }: Props) {
  const router = useRouter();
  const { toast } = useToast();
  const [proposal, setProposal] = useState(initial);
  const [generating, setGenerating] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(initial.shareToken ? `/share/${initial.shareToken}` : null);

  const plan = subscription?.plan || "FREE";

  const regenerate = async () => {
    setGenerating(true);
    try {
      const res = await fetch(`/api/proposals/${proposal.id}/ai-generate`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setProposal(data.proposal);
      toast({ title: "Regenerated!", description: "AI has updated your proposal." });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setGenerating(false);
    }
  };

  const createShareLink = async () => {
    if (!canUseShareLinks(plan)) {
      toast({ title: "Upgrade required", description: "Upgrade to share proposals with clients.", variant: "destructive" });
      return;
    }
    setSharing(true);
    try {
      const res = await fetch(`/api/proposals/${proposal.id}/share`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({}) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      const url = `${window.location.origin}/share/${data.shareToken}`;
      setShareUrl(url);
      await navigator.clipboard.writeText(url);
      toast({ title: "Link copied!", description: "Share link copied to clipboard." });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setSharing(false);
    }
  };

  const exportPdf = () => {
    if (!canExportPDF(plan)) {
      toast({ title: "Upgrade required", description: "Upgrade to export PDF.", variant: "destructive" });
      return;
    }
    window.open(`/api/proposals/${proposal.id}/pdf`, "_blank");
  };

  const content = proposal.content as any;
  const scopeOfWork = proposal.scopeOfWork as any;
  const pricing = proposal.pricing as any;
  const contract = proposal.contract as any;
  const hasContent = content || scopeOfWork || pricing;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-3">
          <Button variant="ghost" size="sm" onClick={() => router.push("/dashboard/proposals")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">{proposal.title}</h1>
            <p className="text-sm text-gray-500">
              {proposal.clientName} {proposal.clientCompany ? `· ${proposal.clientCompany}` : ""}
              {" · "}Updated {formatDate(proposal.updatedAt)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Badge className={getStatusColor(proposal.status)} variant="outline">
            {getStatusLabel(proposal.status)}
          </Badge>
          <Button variant="outline" size="sm" onClick={regenerate} disabled={generating}>
            {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            <span className="ml-2">{generating ? "Generating..." : "Regenerate"}</span>
          </Button>
          <Button variant="outline" size="sm" onClick={createShareLink} disabled={sharing}>
            {sharing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Share2 className="h-4 w-4" />}
            <span className="ml-2">Share</span>
          </Button>
          <Button variant="outline" size="sm" onClick={exportPdf}>
            <Download className="h-4 w-4 mr-2" /> Export
          </Button>
          {shareUrl && (
            <Button variant="outline" size="sm" asChild>
              <a href={shareUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" /> Preview
              </a>
            </Button>
          )}
        </div>
      </div>

      {shareUrl && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4 flex items-center justify-between">
          <span className="text-sm text-green-700">Share link: <span className="font-medium">{shareUrl}</span></span>
          <Button size="sm" variant="ghost" onClick={() => { navigator.clipboard.writeText(`${window.location.origin}${shareUrl}`); toast({ title: "Copied!" }); }}>
            <Copy className="h-3 w-3" />
          </Button>
        </div>
      )}

      {!hasContent && (
        <Card className="mb-6">
          <CardContent className="py-12 text-center">
            <Sparkles className="h-12 w-12 text-blue-300 mx-auto mb-4" />
            <p className="font-medium text-gray-600 mb-2">No AI content generated yet</p>
            <p className="text-sm text-gray-400 mb-4">Click Regenerate to generate scope of work, pricing, and contract.</p>
            <Button onClick={regenerate} disabled={generating}>
              {generating ? <><Loader2 className="h-4 w-4 animate-spin mr-2" />Generating...</> : <><Sparkles className="h-4 w-4 mr-2" />Generate Now</>}
            </Button>
          </CardContent>
        </Card>
      )}

      {hasContent && (
        <Tabs defaultValue="overview">
          <TabsList className="mb-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="scope">Scope of Work</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
            <TabsTrigger value="contract">Contract</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <Card>
              <CardHeader><CardTitle>Executive Summary</CardTitle></CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">{content?.executiveSummary || "No summary generated."}</p>
                {content?.timeline && (
                  <div className="mt-6">
                    <h3 className="font-semibold mb-3">Timeline</h3>
                    <div className="space-y-2">
                      {content.timeline.milestones?.map((m: any, i: number) => (
                        <div key={i} className="flex gap-4 text-sm">
                          <span className="text-gray-400 w-16 shrink-0">{m.date}</span>
                          <div>
                            <span className="font-medium">{m.name}</span>
                            <span className="text-gray-500 ml-2">{m.description}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="scope">
            <Card>
              <CardHeader><CardTitle>Scope of Work</CardTitle></CardHeader>
              <CardContent>
                {scopeOfWork ? (
                  <div className="space-y-6">
                    <p className="text-gray-700">{scopeOfWork.overview}</p>
                    {scopeOfWork.phases?.map((phase: any, i: number) => (
                      <div key={i} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{phase.name}</h3>
                          <Badge variant="secondary">{phase.duration}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{phase.description}</p>
                        <ul className="space-y-1">
                          {phase.deliverables?.map((d: string, j: number) => (
                            <li key={j} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {scopeOfWork.exclusions?.length > 0 && (
                      <div>
                        <h3 className="font-semibold mb-2">Not Included</h3>
                        <ul className="space-y-1">
                          {scopeOfWork.exclusions.map((e: string, i: number) => (
                            <li key={i} className="text-sm text-gray-500">• {e}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ) : <p className="text-gray-400">No scope of work generated.</p>}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pricing">
            <Card>
              <CardHeader><CardTitle>Pricing Packages</CardTitle></CardHeader>
              <CardContent>
                {pricing ? (
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      {pricing.packages?.map((pkg: any, i: number) => (
                        <div key={i} className={`rounded-lg border p-4 ${pkg.recommended ? "border-blue-600 bg-blue-50 ring-2 ring-blue-600" : ""}`}>
                          {pkg.recommended && <Badge className="mb-2">Recommended</Badge>}
                          <h3 className="font-semibold text-lg">{pkg.name}</h3>
                          <p className="text-2xl font-bold my-2">{formatCurrency(pkg.price)}</p>
                          <p className="text-sm text-gray-500 mb-3">{pkg.description}</p>
                          <ul className="space-y-1">
                            {pkg.features?.map((f: string, j: number) => (
                              <li key={j} className="flex items-start gap-2 text-sm">
                                <CheckCircle className="h-3 w-3 text-green-500 mt-1 shrink-0" />
                                {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    {pricing.notes && <p className="text-sm text-gray-500 mt-4">{pricing.notes}</p>}
                  </div>
                ) : <p className="text-gray-400">No pricing generated.</p>}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contract">
            <Card>
              <CardHeader><CardTitle>Contract Terms</CardTitle></CardHeader>
              <CardContent>
                {contract ? (
                  <div className="space-y-4">
                    {[
                      { label: "Payment Terms", value: contract.paymentTerms },
                      { label: "Revisions", value: contract.revisions },
                      { label: "Intellectual Property", value: contract.intellectualProperty },
                      { label: "Confidentiality", value: contract.confidentiality },
                      { label: "Termination", value: contract.termination },
                    ].filter(item => item.value).map((item) => (
                      <div key={item.label} className="border-b pb-4">
                        <h3 className="font-semibold text-sm mb-1">{item.label}</h3>
                        <p className="text-sm text-gray-700">{item.value}</p>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-gray-400">No contract terms generated.</p>}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
