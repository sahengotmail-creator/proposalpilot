import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDate, formatCurrency } from "@/lib/utils";
import { CheckCircle, Zap } from "lucide-react";

export default async function SharePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;

  const proposal = await prisma.proposal.findFirst({
    where: {
      shareToken: token,
      OR: [
        { shareTokenExpiresAt: null },
        { shareTokenExpiresAt: { gt: new Date() } },
      ],
    },
    include: { user: { select: { name: true, email: true, company: true } } },
  });

  if (!proposal) notFound();

  // Track view
  await prisma.proposal.update({
    where: { id: proposal.id },
    data: {
      viewCount: { increment: 1 },
      status: proposal.status === "SENT" ? "VIEWED" : proposal.status,
      viewedAt: proposal.viewedAt || new Date(),
    },
  });

  await prisma.analyticsEvent.create({
    data: { proposalId: proposal.id, type: "proposal_viewed" },
  });

  const content = proposal.content as any;
  const scopeOfWork = proposal.scopeOfWork as any;
  const pricing = proposal.pricing as any;
  const contract = proposal.contract as any;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-700 text-white py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <p className="text-blue-200 text-sm mb-2">Proposal from {proposal.user?.name || proposal.user?.company || "Your Service Provider"}</p>
          <h1 className="text-3xl font-bold mb-2">{proposal.title}</h1>
          <p className="text-blue-100">
            Prepared for {proposal.clientName}
            {proposal.clientCompany ? ` · ${proposal.clientCompany}` : ""}
            {" · "}{formatDate(proposal.createdAt)}
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-10 space-y-8">
        {/* Executive Summary */}
        {content?.executiveSummary && (
          <section className="bg-white rounded-xl border p-8">
            <h2 className="text-xl font-bold mb-4">Executive Summary</h2>
            <p className="text-gray-700 leading-relaxed">{content.executiveSummary}</p>
          </section>
        )}

        {/* Scope */}
        {scopeOfWork && (
          <section className="bg-white rounded-xl border p-8">
            <h2 className="text-xl font-bold mb-4">Scope of Work</h2>
            <p className="text-gray-700 mb-6">{scopeOfWork.overview}</p>
            <div className="space-y-6">
              {scopeOfWork.phases?.map((phase: any, i: number) => (
                <div key={i} className="border-l-4 border-blue-500 pl-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{phase.name}</h3>
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{phase.duration}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1 mb-3">{phase.description}</p>
                  <ul className="space-y-1">
                    {phase.deliverables?.map((d: string, j: number) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Pricing */}
        {pricing && (
          <section className="bg-white rounded-xl border p-8">
            <h2 className="text-xl font-bold mb-6">Investment Options</h2>
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              {pricing.packages?.map((pkg: any, i: number) => (
                <div key={i} className={`rounded-lg border p-5 ${pkg.recommended ? "border-blue-600 ring-2 ring-blue-600 bg-blue-50" : ""}`}>
                  {pkg.recommended && (
                    <span className="inline-block bg-blue-600 text-white text-xs px-2 py-1 rounded-full mb-3">Recommended</span>
                  )}
                  <h3 className="font-bold text-lg">{pkg.name}</h3>
                  <p className="text-3xl font-bold my-2">{formatCurrency(pkg.price)}</p>
                  <p className="text-sm text-gray-600 mb-3">{pkg.description}</p>
                  <ul className="space-y-2">
                    {pkg.features?.map((f: string, j: number) => (
                      <li key={j} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {pricing.notes && <p className="text-sm text-gray-500">{pricing.notes}</p>}
          </section>
        )}

        {/* Contract */}
        {contract && (
          <section className="bg-white rounded-xl border p-8">
            <h2 className="text-xl font-bold mb-4">Terms & Conditions</h2>
            <div className="space-y-4">
              {[
                { label: "Payment Terms", value: contract.paymentTerms },
                { label: "Revisions", value: contract.revisions },
                { label: "Intellectual Property", value: contract.intellectualProperty },
                { label: "Confidentiality", value: contract.confidentiality },
                { label: "Termination", value: contract.termination },
              ].filter(t => t.value).map((t) => (
                <div key={t.label} className="border-b pb-3">
                  <p className="font-medium text-sm">{t.label}</p>
                  <p className="text-sm text-gray-600 mt-1">{t.value}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <div className="border-t py-6 text-center text-sm text-gray-400">
        <div className="flex items-center justify-center gap-1 mb-1">
          <Zap className="h-3 w-3" />
          Powered by ProposalPilot
        </div>
        <p>Questions? Contact {proposal.user?.email}</p>
      </div>
    </div>
  );
}
