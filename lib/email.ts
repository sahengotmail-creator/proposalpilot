import nodemailer from "nodemailer";
import { absoluteUrl } from "@/lib/utils";

const transporter =
  process.env.EMAIL_SERVER_HOST
    ? nodemailer.createTransport({
        host: process.env.EMAIL_SERVER_HOST,
        port: Number(process.env.EMAIL_SERVER_PORT || 587),
        secure: process.env.EMAIL_SERVER_PORT === "465",
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD,
        },
      })
    : null;

const FROM = process.env.EMAIL_FROM || "ProposalPilot <noreply@proposalpilot.com>";

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail(options: EmailOptions) {
  if (!transporter) {
    console.log("[Email] Not configured. Would send:", options.subject, "to", options.to);
    return;
  }
  await transporter.sendMail({ from: FROM, ...options });
}

export async function sendWelcomeEmail(user: { name?: string | null; email: string }) {
  await sendEmail({
    to: user.email,
    subject: "Welcome to ProposalPilot 🚀",
    html: `
      <h1>Welcome to ProposalPilot, ${user.name || "there"}!</h1>
      <p>You're all set to start creating winning proposals in minutes.</p>
      <p>Your 14-day free trial has started. No credit card required.</p>
      <p><a href="${absoluteUrl("/dashboard")}">Get started now →</a></p>
      <hr/>
      <p>Questions? Reply to this email and we'll help you out.</p>
    `,
  });
}

export async function sendProposalSentEmail(opts: {
  fromName: string;
  toEmail: string;
  proposalTitle: string;
  shareUrl: string;
}) {
  await sendEmail({
    to: opts.toEmail,
    subject: `Proposal: ${opts.proposalTitle}`,
    html: `
      <h1>You've received a proposal from ${opts.fromName}</h1>
      <p>Please review the proposal: <strong>${opts.proposalTitle}</strong></p>
      <p><a href="${opts.shareUrl}">View Proposal →</a></p>
    `,
  });
}

export async function sendProposalAcceptedEmail(opts: {
  ownerEmail: string;
  clientName: string;
  proposalTitle: string;
}) {
  await sendEmail({
    to: opts.ownerEmail,
    subject: `🎉 Proposal accepted: ${opts.proposalTitle}`,
    html: `
      <h1>Great news! ${opts.clientName} accepted your proposal.</h1>
      <p>Proposal: <strong>${opts.proposalTitle}</strong></p>
      <p><a href="${absoluteUrl("/dashboard/proposals")}">View in dashboard →</a></p>
    `,
  });
}

export async function sendTrialEndingEmail(user: {
  name?: string | null;
  email: string;
  daysLeft: number;
}) {
  await sendEmail({
    to: user.email,
    subject: `Your ProposalPilot trial ends in ${user.daysLeft} days`,
    html: `
      <h1>Your free trial is almost over, ${user.name || "there"}</h1>
      <p>You have ${user.daysLeft} day${user.daysLeft === 1 ? "" : "s"} left in your trial.</p>
      <p>Upgrade now to keep creating winning proposals without interruption.</p>
      <p><a href="${absoluteUrl("/pricing")}">View Plans →</a></p>
    `,
  });
}

export async function sendPaymentFailedEmail(user: {
  name?: string | null;
  email: string;
}) {
  await sendEmail({
    to: user.email,
    subject: "Action required: Payment failed",
    html: `
      <h1>Your payment failed, ${user.name || "there"}</h1>
      <p>We were unable to process your subscription payment.</p>
      <p>Please update your payment method to continue using ProposalPilot.</p>
      <p><a href="${absoluteUrl("/dashboard/settings/billing")}">Update payment method →</a></p>
    `,
  });
}
