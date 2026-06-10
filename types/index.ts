import { SubscriptionPlan, SubscriptionStatus, ProposalStatus, UserRole } from "@prisma/client";

export interface UserProfile {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  role: UserRole;
  onboarded: boolean;
  trialEndsAt: Date | null;
  company: string | null;
  industry: string | null;
  website: string | null;
  createdAt: Date;
}

export interface SubscriptionInfo {
  id: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  currentPeriodEnd: Date | null;
  cancelAtPeriodEnd: boolean;
  stripeCustomerId: string | null;
}

export interface ProposalSummary {
  id: string;
  title: string;
  clientName: string | null;
  clientCompany: string | null;
  status: ProposalStatus;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface DashboardStats {
  totalProposals: number;
  sentProposals: number;
  acceptedProposals: number;
  winRate: number;
  monthlyViews: number;
}

export interface AdminStats {
  totalUsers: number;
  activeSubscriptions: number;
  totalProposals: number;
  monthlyRevenue: number;
  trialUsers: number;
  churnRate: number;
}

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role?: UserRole;
      onboarded?: boolean;
    };
  }
}
