import OpenAI from "openai";

export const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export interface ProposalContext {
  clientName: string;
  clientCompany?: string;
  projectType?: string;
  description: string;
  goals?: string;
  budget?: string;
  timeline?: string;
  deliverables?: string;
}

export interface GeneratedProposal {
  executiveSummary: string;
  scopeOfWork: {
    overview: string;
    phases: Array<{
      name: string;
      description: string;
      deliverables: string[];
      duration: string;
    }>;
    exclusions: string[];
  };
  pricing: {
    packages: Array<{
      name: string;
      price: number;
      description: string;
      features: string[];
      recommended?: boolean;
    }>;
    notes: string;
  };
  contract: {
    terms: string[];
    paymentTerms: string;
    revisions: string;
    intellectualProperty: string;
    confidentiality: string;
    termination: string;
  };
  timeline: {
    startDate: string;
    endDate: string;
    milestones: Array<{
      name: string;
      date: string;
      description: string;
    }>;
  };
}

const MOCK_PROPOSAL: GeneratedProposal = {
  executiveSummary:
    "We are excited to present this proposal for your project. Our team brings deep expertise and a proven track record to deliver exceptional results that meet your goals and exceed your expectations.",
  scopeOfWork: {
    overview:
      "This project encompasses a comprehensive solution tailored to your specific needs, delivered through a structured, phased approach.",
    phases: [
      {
        name: "Discovery & Planning",
        description:
          "In-depth analysis of requirements, stakeholder interviews, and project planning.",
        deliverables: [
          "Requirements document",
          "Project plan",
          "Technical specification",
        ],
        duration: "1 week",
      },
      {
        name: "Design & Development",
        description:
          "Core implementation and design work based on approved specifications.",
        deliverables: [
          "Design mockups",
          "Working prototype",
          "Core features implemented",
        ],
        duration: "3-4 weeks",
      },
      {
        name: "Testing & Launch",
        description:
          "Quality assurance, bug fixes, and production deployment.",
        deliverables: [
          "QA report",
          "Bug fixes",
          "Launch-ready product",
          "Documentation",
        ],
        duration: "1 week",
      },
    ],
    exclusions: [
      "Third-party integrations not listed in scope",
      "Ongoing maintenance after launch",
      "Content creation unless specified",
    ],
  },
  pricing: {
    packages: [
      {
        name: "Essential",
        price: 2500,
        description: "Core deliverables to get you up and running quickly.",
        features: [
          "Core feature set",
          "1 revision round",
          "Email support",
          "2 weeks delivery",
        ],
      },
      {
        name: "Professional",
        price: 4500,
        description: "Full-featured solution with premium support.",
        features: [
          "Everything in Essential",
          "3 revision rounds",
          "Priority support",
          "Analytics setup",
          "4 weeks delivery",
        ],
        recommended: true,
      },
      {
        name: "Enterprise",
        price: 8000,
        description: "Complete solution with ongoing support and customization.",
        features: [
          "Everything in Professional",
          "Unlimited revisions",
          "Dedicated support",
          "Custom integrations",
          "6 weeks delivery",
          "3 months post-launch support",
        ],
      },
    ],
    notes:
      "Prices are in USD. A 50% deposit is required to begin work, with the remaining balance due upon project completion.",
  },
  contract: {
    terms: [
      "This agreement is between the service provider and the client named in this proposal.",
      "Work will commence upon receipt of signed agreement and initial deposit.",
      "All work is subject to the scope defined in this proposal.",
    ],
    paymentTerms:
      "50% deposit upfront, 50% upon project completion. Net-15 payment terms.",
    revisions: "Number of revisions as specified in the selected package.",
    intellectualProperty:
      "Upon full payment, the client receives full ownership of all deliverables.",
    confidentiality:
      "Both parties agree to maintain confidentiality of all shared information.",
    termination:
      "Either party may terminate with 14 days written notice. Work completed to date will be billed.",
  },
  timeline: {
    startDate: "Upon project kickoff",
    endDate: "As per selected package",
    milestones: [
      {
        name: "Project Kickoff",
        date: "Week 1",
        description: "Kickoff meeting, requirements finalization",
      },
      {
        name: "Design Approval",
        date: "Week 2",
        description: "Design review and approval",
      },
      {
        name: "Development Complete",
        date: "Week 5",
        description: "Core development finished",
      },
      {
        name: "Launch",
        date: "Week 6",
        description: "Production deployment and handover",
      },
    ],
  },
};

export async function generateProposal(
  context: ProposalContext
): Promise<GeneratedProposal> {
  if (!openai) {
    // Return mock data when OpenAI is not configured
    return MOCK_PROPOSAL;
  }

  const prompt = `You are an expert business proposal writer. Generate a comprehensive, professional proposal based on the following client information.

Client Information:
- Client Name: ${context.clientName}
- Company: ${context.clientCompany || "Not provided"}
- Project Type: ${context.projectType || "General project"}
- Project Description: ${context.description}
- Goals: ${context.goals || "Not specified"}
- Budget Range: ${context.budget || "Not specified"}
- Timeline: ${context.timeline || "Flexible"}
- Deliverables Requested: ${context.deliverables || "As appropriate"}

Generate a detailed proposal with:
1. Executive summary (2-3 paragraphs)
2. Scope of work with 3 phases, each with deliverables and duration
3. Three pricing packages (Essential, Professional, Enterprise) with realistic pricing based on the budget range
4. Contract terms
5. Timeline with milestones

Respond with valid JSON matching this exact structure:
{
  "executiveSummary": "string",
  "scopeOfWork": {
    "overview": "string",
    "phases": [{"name": "string", "description": "string", "deliverables": ["string"], "duration": "string"}],
    "exclusions": ["string"]
  },
  "pricing": {
    "packages": [{"name": "string", "price": number, "description": "string", "features": ["string"], "recommended": boolean}],
    "notes": "string"
  },
  "contract": {
    "terms": ["string"],
    "paymentTerms": "string",
    "revisions": "string",
    "intellectualProperty": "string",
    "confidentiality": "string",
    "termination": "string"
  },
  "timeline": {
    "startDate": "string",
    "endDate": "string",
    "milestones": [{"name": "string", "date": "string", "description": "string"}]
  }
}`;

  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
    temperature: 0.7,
    max_tokens: 3000,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("No response from OpenAI");

  return JSON.parse(content) as GeneratedProposal;
}
