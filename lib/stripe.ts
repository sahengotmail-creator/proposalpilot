import Stripe from "stripe";

export const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2026-05-27.dahlia",
    })
  : null;

export const PLANS = {
  STARTER: {
    name: "Starter",
    price: 29,
    priceId: process.env.STRIPE_STARTER_PRICE_ID || "",
    features: [
      "10 proposals/month",
      "20 AI generations/month",
      "PDF export",
      "5 custom templates",
      "Share links",
      "Email support",
    ],
    limits: {
      proposals: 10,
      aiGenerations: 20,
      templates: 5,
      customBranding: false,
      analytics: false,
      teamMembers: 1,
    },
  },
  PRO: {
    name: "Pro",
    price: 59,
    priceId: process.env.STRIPE_PRO_PRICE_ID || "",
    features: [
      "50 proposals/month",
      "Unlimited AI generations",
      "PDF export",
      "Unlimited templates",
      "Custom branding",
      "Analytics dashboard",
      "Priority support",
    ],
    limits: {
      proposals: 50,
      aiGenerations: -1, // unlimited
      templates: -1,
      customBranding: true,
      analytics: true,
      teamMembers: 3,
    },
  },
  AGENCY: {
    name: "Agency",
    price: 99,
    priceId: process.env.STRIPE_AGENCY_PRICE_ID || "",
    features: [
      "Unlimited proposals",
      "Unlimited AI generations",
      "PDF export",
      "Unlimited templates",
      "White label / custom branding",
      "Advanced analytics",
      "Team members (up to 10)",
      "Priority support",
      "Custom contract templates",
    ],
    limits: {
      proposals: -1,
      aiGenerations: -1,
      templates: -1,
      customBranding: true,
      analytics: true,
      teamMembers: 10,
    },
  },
} as const;

export type PlanKey = keyof typeof PLANS;
