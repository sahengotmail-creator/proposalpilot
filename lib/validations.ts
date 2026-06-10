import { z } from "zod";

export const createProposalSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  clientName: z.string().min(1, "Client name is required").max(100),
  clientEmail: z.string().email("Invalid email").optional().or(z.literal("")),
  clientCompany: z.string().max(100).optional(),
  projectType: z.string().max(100).optional(),
  budget: z.string().max(50).optional(),
  timeline: z.string().max(100).optional(),
  description: z.string().min(10, "Please provide a description").max(5000),
  goals: z.string().max(2000).optional(),
  deliverables: z.string().max(2000).optional(),
  templateId: z.string().optional(),
});

export const updateProposalSchema = createProposalSchema.partial().extend({
  status: z
    .enum(["DRAFT", "SENT", "VIEWED", "ACCEPTED", "REJECTED"])
    .optional(),
  content: z.any().optional(),
  scopeOfWork: z.any().optional(),
  pricing: z.any().optional(),
  contract: z.any().optional(),
});

export const createTemplateSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  description: z.string().max(500).optional(),
  content: z.any(),
  scopeOfWork: z.any().optional(),
  pricing: z.any().optional(),
  category: z.string().max(50).optional(),
  isPublic: z.boolean().default(false),
});

export const updateTemplateSchema = createTemplateSchema.partial();

export const shareLinkSchema = z.object({
  expiresInDays: z.number().min(1).max(365).optional(),
  password: z.string().max(100).optional(),
});

export const onboardingSchema = z.object({
  company: z.string().max(100).optional(),
  industry: z.string().max(100).optional(),
  website: z.string().url("Invalid URL").optional().or(z.literal("")),
});

export const analyticsEventSchema = z.object({
  type: z.string().min(1).max(100),
  proposalId: z.string().optional(),
  metadata: z.record(z.string(), z.union([z.string(), z.number(), z.boolean(), z.null()])).optional(),
});

export type CreateProposalInput = z.infer<typeof createProposalSchema>;
export type UpdateProposalInput = z.infer<typeof updateProposalSchema>;
export type CreateTemplateInput = z.infer<typeof createTemplateSchema>;
export type UpdateTemplateInput = z.infer<typeof updateTemplateSchema>;
export type ShareLinkInput = z.infer<typeof shareLinkSchema>;
export type OnboardingInput = z.infer<typeof onboardingSchema>;
