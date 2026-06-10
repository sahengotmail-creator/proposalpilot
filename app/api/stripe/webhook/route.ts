import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import Stripe from "stripe";

// Helper to safely read period timestamps from older and newer Stripe API versions
function getSubscriptionPeriod(sub: Stripe.Subscription): { start: Date; end: Date } {
  // In Stripe API >= 2026, current_period_* moved to subscription item level
  const item = sub.items.data[0];
  const itemPeriod = item?.billing_thresholds
    ? undefined
    : (item as unknown as { current_period_start?: number; current_period_end?: number });
  const rawSub = sub as unknown as { current_period_start?: number; current_period_end?: number };
  const startTs = rawSub.current_period_start ?? itemPeriod?.current_period_start ?? sub.billing_cycle_anchor;
  const endTs = rawSub.current_period_end ?? itemPeriod?.current_period_end ?? (sub.billing_cycle_anchor + 30 * 24 * 60 * 60);
  return { start: new Date(startTs * 1000), end: new Date(endTs * 1000) };
}


export async function POST(req: NextRequest) {
  if (!stripe) return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });

  const body = await req.text();
  const signature = req.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "No signature" }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    console.error("[webhook] Invalid signature:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        const plan = session.metadata?.plan;
        if (userId && plan && session.subscription) {
          const sub = await stripe.subscriptions.retrieve(session.subscription as string);
          const { start, end } = getSubscriptionPeriod(sub);
          await prisma.subscription.upsert({
            where: { userId },
            create: {
              userId,
              stripeCustomerId: session.customer as string,
              stripeSubscriptionId: sub.id,
              stripePriceId: sub.items.data[0]?.price.id,
              status: "ACTIVE",
              plan: plan as any,
              currentPeriodStart: start,
              currentPeriodEnd: end,
            },
            update: {
              stripeSubscriptionId: sub.id,
              stripePriceId: sub.items.data[0]?.price.id,
              status: "ACTIVE",
              plan: plan as any,
              currentPeriodStart: start,
              currentPeriodEnd: end,
            },
          });
        }
        break;
      }

      case "customer.subscription.updated": {
        const sub = event.data.object as Stripe.Subscription;
        const dbSub = await prisma.subscription.findFirst({ where: { stripeSubscriptionId: sub.id } });
        if (dbSub) {
          const { start, end } = getSubscriptionPeriod(sub);
          await prisma.subscription.update({
            where: { id: dbSub.id },
            data: {
              status: sub.status.toUpperCase() as any,
              currentPeriodStart: start,
              currentPeriodEnd: end,
              cancelAtPeriodEnd: sub.cancel_at_period_end,
            },
          });
        }
        break;
      }

      case "customer.subscription.deleted": {
        const sub = event.data.object as Stripe.Subscription;
        const dbSub = await prisma.subscription.findFirst({ where: { stripeSubscriptionId: sub.id } });
        if (dbSub) {
          await prisma.subscription.update({
            where: { id: dbSub.id },
            data: { status: "CANCELED", plan: "FREE" },
          });
        }
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const dbSub = await prisma.subscription.findFirst({ where: { stripeCustomerId: invoice.customer as string } });
        if (dbSub) {
          await prisma.subscription.update({ where: { id: dbSub.id }, data: { status: "PAST_DUE" } });
        }
        break;
      }
    }
  } catch (err) {
    console.error("[webhook] Handler error:", err);
    return NextResponse.json({ error: "Handler failed" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
