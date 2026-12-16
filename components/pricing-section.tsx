"use client";

import { Suspense, useEffect, useState, type CSSProperties } from "react";
import { Depth } from "@/components/depth";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { ProcessingOverlay } from "@/components/processing-overlay";
import type { AppSource } from "@/lib/app-source";
import { getAppSource, withAppSource } from "@/lib/app-source";

function getErrorMessage(error: unknown, fallback: string) {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

// `tier` is the billing ID sent to checkout; only the display names changed.
const plans = [
  {
    name: "Essential",
    tier: "w2_basic",
    price: "Free",
    period: "",
    description: "Your paychecks, tracked and explained",
    features: [
      "Track paychecks and hours",
      "Net pay after federal, state, and FICA",
      "Custom pay periods",
      "Earnings reports",
      "Export and share paystub summaries",
    ],
    cta: "Get started",
    recommended: false,
  },
  {
    name: "Pro",
    tier: "independent_basic",
    price: "$12.99",
    period: "/month",
    description: "Your business income, without paycheck tracking",
    features: [
      "Business income from every way you get paid",
      "Expense tracking with receipt uploads",
      "Advanced analytics",
      "Monthly, quarterly, and yearly P&Ls",
      "Branded invoices with card and bank payments",
      "Take card payments with a QR code",
      "Online booking with deposits and reminders",
    ],
    cta: "Choose Pro",
    recommended: false,
  },
  {
    name: "Complete",
    tier: "hybrid_plus",
    price: "$13.99",
    period: "/month",
    description: "Your paychecks and your business, side by side",
    features: [
      "Everything in Pro",
      "Plus paycheck tracking and net pay from Essential",
      "W-2 and business income in one total",
      "Unlimited income sources",
      "Custom categories",
    ],
    cta: "Choose Complete",
    recommended: true,
  },
];

type PricingSectionProps = {
  source?: AppSource | null;
};

export function PricingSection({ source = null }: PricingSectionProps) {
  return (
    <Suspense fallback={<PricingSectionContent source={source} />}>
      <PricingSectionWithSearchParams fallbackSource={source} />
    </Suspense>
  );
}

function PricingSectionWithSearchParams({
  fallbackSource,
}: {
  fallbackSource: AppSource | null;
}) {
  const searchParams = useSearchParams();
  const source = getAppSource(searchParams.get("source")) ?? fallbackSource;

  return <PricingSectionContent source={source} />;
}

// A launch-deal code (FIRST50) typed here, or claimed from the promo popup,
// is sent with checkout and replaces the 30-day trial with a free year. Kept
// in sessionStorage so it survives the trip through sign-up.
export const PROMO_CODE_STORAGE_KEY = "521-promo-code";
export const PROMO_CODE_EVENT = "521-promo-code";

function PricingSectionContent({ source }: { source: AppSource | null }) {
  const router = useRouter();
  const { user, authLoading } = useAuth();
  const [activeTier, setActiveTier] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [showCodeBox, setShowCodeBox] = useState(false);

  useEffect(() => {
    const load = () => {
      const saved = window.sessionStorage.getItem(PROMO_CODE_STORAGE_KEY);
      if (saved) {
        setPromoCode(saved);
        setShowCodeBox(true);
      }
    };
    load();
    window.addEventListener(PROMO_CODE_EVENT, load);
    return () => window.removeEventListener(PROMO_CODE_EVENT, load);
  }, []);

  function updatePromoCode(value: string) {
    const code = value.toUpperCase().replace(/\s+/g, "");
    setPromoCode(code);
    if (code) window.sessionStorage.setItem(PROMO_CODE_STORAGE_KEY, code);
    else window.sessionStorage.removeItem(PROMO_CODE_STORAGE_KEY);
  }

  async function handleCheckout(tier: string) {
    setError("");

    if (authLoading) {
      return;
    }

    if (!user) {
      const nextPath = withAppSource("/#pricing", source);
      const signupParams = new URLSearchParams({
        next: nextPath,
        // Lets the signup record which plan the person was going for.
        plan: tier,
      });

      if (source) {
        signupParams.set("source", source);
      }

      router.push(`/signup?${signupParams.toString()}`);
      return;
    }

    const checkoutEndpoint = process.env.NEXT_PUBLIC_API_CREATE_CHECKOUT_SESSION;
    if (!checkoutEndpoint) {
      setError("Checkout is not configured yet.");
      return;
    }

    try {
      setActiveTier(tier);
      const idToken = await user.getIdToken();
      // Essential is already free, so a code only goes with Pro or Complete.
      const code = tier !== "w2_basic" ? promoCode.trim() : "";
      const payload = {
        tier,
        ...(source ? { source } : {}),
        ...(code ? { promoCode: code } : {}),
      };

      const response = await fetch(checkoutEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok || !data.ok || !data.url) {
        throw new Error(data?.error ?? "Unable to start checkout.");
      }

      window.location.href = data.url;
    } catch (error: unknown) {
      setError(getErrorMessage(error, "Unable to start checkout."));
      setActiveTier(null);
    }
  }

  return (
    <section id="pricing" className="scroll-mt-16 bg-surface py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ProcessingOverlay
          open={activeTier !== null}
          label="Redirecting to payment..."
          fullscreen
        />
        {/* Section Header */}
        <div className="mx-auto mb-20 max-w-3xl text-center lg:mb-28">
          <span className="eyebrow section-label mb-8">03 / Pricing</span>
          <h2 className="mb-6 text-4xl font-normal leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
            <span className="text-balance">Simple, transparent pricing</span>
          </h2>
          <p className="mx-auto max-w-xl text-lg text-muted-foreground">
            Start with your paychecks for free. Pro is for business income. Complete puts both in one place. No
            hidden fees.
          </p>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
            Pro and Complete start with 30 days free.
          </p>
          <div className="mx-auto mt-4 max-w-xs">
            {showCodeBox ? (
              <label className="block text-left text-sm text-muted-foreground">
                Promo code
                <input
                  type="text"
                  value={promoCode}
                  onChange={(event) => updatePromoCode(event.target.value)}
                  placeholder="e.g. FIRST50"
                  autoCapitalize="characters"
                  autoComplete="off"
                  spellCheck={false}
                  className="mt-1 h-11 w-full rounded-lg border border-border bg-background px-3 font-mono tracking-[0.15em] text-foreground"
                />
                <span className="mt-1 block text-xs">
                  Applies when you choose Pro or Complete, instead of the 30-day trial.
                </span>
              </label>
            ) : (
              <button
                type="button"
                onClick={() => setShowCodeBox(true)}
                className="text-sm text-primary underline underline-offset-2"
              >
                Have a code?
              </button>
            )}
          </div>
          {error ? <p className="mt-4 text-sm text-red-400">{error}</p> : null}
        </div>

        {/* Pricing Cards */}
        <div className="grid items-start gap-6 md:grid-cols-3">
          {/* Each card swings in from its side (see .fan-in) and, on a mouse,
              tilts toward the pointer. */}
          {plans.map((plan, index) => (
            <Depth
              key={plan.tier}
              pointer
              style={{ "--side": index - 1 } as CSSProperties}
              className={`fan-in relative rounded-2xl border bg-card p-8 ${
                plan.recommended ? "border-primary" : "border-border"
              }`}
            >
              {plan.recommended ? (
                <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground">
                  Recommended
                </span>
              ) : null}

              <div className="mb-6">
                <h3 className="text-xl font-medium text-foreground">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-8">
                <span className="font-[family-name:var(--font-display)] text-4xl tabular-nums tracking-tight text-foreground">{plan.price}</span>
                <span className="ml-1 text-sm text-muted-foreground">{plan.period}</span>
              </div>

              <Button
                onClick={() => handleCheckout(plan.tier)}
                disabled={authLoading || activeTier === plan.tier}
                variant={plan.recommended ? "default" : "outline"}
                className={`mb-8 h-11 w-full ${
                  plan.recommended ? "" : "border-border text-foreground hover:bg-secondary"
                }`}
              >
                {activeTier === plan.tier ? "Redirecting to payment..." : plan.cta}
              </Button>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-foreground/40" />
                    {feature}
                  </li>
                ))}
              </ul>
            </Depth>
          ))}
        </div>
      </div>
    </section>
  );
}
