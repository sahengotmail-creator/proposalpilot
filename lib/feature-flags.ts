import { SubscriptionPlan } from "@prisma/client";

export interface PlanLimits {
  proposals: number; // -1 = unlimited
  aiGenerations: number;
  templates: number;
  customBranding: boolean;
  analytics: boolean;
  teamMembers: number;
  pdfExport: boolean;
  shareLinks: boolean;
  prioritySupport: boolean;
  whiteLabel: boolean;
}

export const PLAN_LIMITS: Record<SubscriptionPlan, PlanLimits> = {
  FREE: {
    proposals: 3,
    aiGenerations: 3,
    templates: 1,
    customBranding: false,
    analytics: false,
    teamMembers: 1,
    pdfExport: false,
    shareLinks: false,
    prioritySupport: false,
    whiteLabel: false,
  },
  STARTER: {
    proposals: 10,
    aiGenerations: 20,
    templates: 5,
    customBranding: false,
    analytics: false,
    teamMembers: 1,
    pdfExport: true,
    shareLinks: true,
    prioritySupport: false,
    whiteLabel: false,
  },
  PRO: {
    proposals: 50,
    aiGenerations: -1,
    templates: -1,
    customBranding: true,
    analytics: true,
    teamMembers: 3,
    pdfExport: true,
    shareLinks: true,
    prioritySupport: true,
    whiteLabel: false,
  },
  AGENCY: {
    proposals: -1,
    aiGenerations: -1,
    templates: -1,
    customBranding: true,
    analytics: true,
    teamMembers: 10,
    pdfExport: true,
    shareLinks: true,
    prioritySupport: true,
    whiteLabel: true,
  },
};

export function getPlanLimits(plan: SubscriptionPlan): PlanLimits {
  return PLAN_LIMITS[plan];
}

export function canCreateProposal(plan: SubscriptionPlan, currentCount: number): boolean {
  const limits = getPlanLimits(plan);
  return limits.proposals === -1 || currentCount < limits.proposals;
}

export function canUseAI(plan: SubscriptionPlan, monthlyUsage: number): boolean {
  const limits = getPlanLimits(plan);
  return limits.aiGenerations === -1 || monthlyUsage < limits.aiGenerations;
}

export function canExportPDF(plan: SubscriptionPlan): boolean {
  return getPlanLimits(plan).pdfExport;
}

export function canUseShareLinks(plan: SubscriptionPlan): boolean {
  return getPlanLimits(plan).shareLinks;
}

export function canAccessAnalytics(plan: SubscriptionPlan): boolean {
  return getPlanLimits(plan).analytics;
}

export function canUseCustomBranding(plan: SubscriptionPlan): boolean {
  return getPlanLimits(plan).customBranding;
}

export function getUpgradeMessage(feature: string): string {
  const messages: Record<string, string> = {
    proposals: "Upgrade to create more proposals",
    ai: "Upgrade for more AI generations",
    pdf: "Upgrade to export proposals as PDF",
    share: "Upgrade to share proposals with clients",
    analytics: "Upgrade to access analytics",
    branding: "Upgrade to add custom branding",
  };
  return messages[feature] || "Upgrade to access this feature";
}
