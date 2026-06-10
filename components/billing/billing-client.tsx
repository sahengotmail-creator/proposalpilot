"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, CreditCard, ArrowRight } from "lucide-react";
import { PLANS } from "@/lib/stripe";
import { getStatusColor, getStatusLabel, formatDate } from "@/lib/utils";
import Link from "next/link";
import type { PlanKey } from "@/lib/stripe";

interface Props {
  subscription: any;
}

export function BillingClient({ subscription }: Props) {
  const { toast } = useToast();
  const [loading, setLoading] = useState<string | null>(null);

  const plan = subscription?.plan || "FREE";
  const status = subscription?.status || "TRIALING";

  const handleUpgrade = async (planKey: PlanKey) => {
    setLoading(planKey);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planKey }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.error === "Stripe not configured") {
          toast({ title: "Demo mode", description: "Stripe is not configured. In production, you'd be redirected to checkout." });
        } else {
          throw new Error(data.error);
        }
        return;
      }
      window.location.href = data.url;
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(null);
    }
  };

  const handleManage = async () => {
    setLoading("manage");
    try {
      const res = await fetch("/api/stripe/portal", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      window.location.href = data.url;
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Billing & Subscription</h1>

      {/* Current plan */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Current Plan</CardTitle>
            <Badge className={getStatusColor(status)} variant="outline">{getStatusLabel(status)}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold">{plan}</p>
              {subscription?.currentPeriodEnd && (
                <p className="text-sm text-gray-500">
                  {subscription.cancelAtPeriodEnd ? "Cancels" : "Renews"} on {formatDate(subscription.currentPeriodEnd)}
                </p>
              )}
              {status === "TRIALING" && (
                <p className="text-sm text-blue-600 font-medium">14-day free trial active</p>
              )}
            </div>
            {plan !== "FREE" && (
              <Button variant="outline" onClick={handleManage} disabled={loading === "manage"}>
                <CreditCard className="h-4 w-4 mr-2" />
                {loading === "manage" ? "Loading..." : "Manage Subscription"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Plans */}
      {plan === "FREE" || status === "TRIALING" ? (
        <div>
          <h2 className="text-lg font-semibold mb-4">Upgrade Your Plan</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {(Object.entries(PLANS) as [PlanKey, typeof PLANS[PlanKey]][]).map(([key, p]) => (
              <Card key={key} className={key === "PRO" ? "border-blue-600 ring-2 ring-blue-600" : ""}>
                <CardHeader>
                  {key === "PRO" && <Badge className="w-fit mb-1">Most Popular</Badge>}
                  <CardTitle>{p.name}</CardTitle>
                  <CardDescription>
                    <span className="text-2xl font-bold text-gray-900">${p.price}</span>/mo
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-3 w-3 text-green-500 mt-1 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="w-full"
                    variant={key === "PRO" ? "default" : "outline"}
                    onClick={() => handleUpgrade(key)}
                    disabled={loading === key}
                  >
                    {loading === key ? "Loading..." : <>Upgrade to {p.name} <ArrowRight className="ml-2 h-4 w-4" /></>}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
