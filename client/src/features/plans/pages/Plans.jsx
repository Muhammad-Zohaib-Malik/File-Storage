import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createSubscription, getCurrentSubscription } from "@/features/plans/api/subscriptionApi";
import { Check, ArrowLeft } from "lucide-react";
import { toast } from "react-hot-toast";

export const PLAN_CATALOG = {
  monthly: [
    {
      id: "price_1SdlVw3cVYZiLez66kQLuZR4",
      name: "Starter",
      tagline: "Great for individuals",
      storage: "2 TB",
      price: 199,
      period: "/mo",
      cta: "Choose 2 TB",
      features: [
        "Secure cloud storage",
        "Link & folder sharing",
        "Basic support",
      ],
      popular: false,
    },
    {
      id: "price_1SdlXM3cVYZiLez6rmv4CnrA",
      name: "Pro",
      tagline: "For creators & devs",
      storage: "5 TB",
      price: 399,
      period: "/mo",
      cta: "Choose 5 TB",
      features: ["Everything in Starter", "Priority uploads", "Email support"],
      popular: true,
    },
    {
      id: "price_1SdlYs3cVYZiLez6gCY2kxdw",
      name: "Ultimate",
      tagline: "Teams & power users",
      storage: "10 TB",
      price: 699,
      period: "/mo",
      cta: "Choose 10 TB",
      features: ["Everything in Pro", "Version history", "Priority support"],
      popular: false,
    },
  ],
  yearly: [
    {
      id: "price_1SdlWe3cVYZiLez6sR5G7rfy",
      name: "Starter",
      tagline: "Great for individuals",
      storage: "2 TB",
      price: 1999,
      period: "/yr",
      cta: "Choose 2 TB",
      features: [
        "Secure cloud storage",
        "Link & folder sharing",
        "Basic support",
      ],
      popular: false,
    },
    {
      id: "price_1SdlYO3cVYZiLez6MJkKRXrM",
      name: "Pro",
      tagline: "For creators & devs",
      storage: "5 TB",
      price: 3999,
      period: "/yr",
      cta: "Choose 5 TB",
      features: ["Everything in Starter", "Priority uploads", "Email support"],
      popular: true,
    },
    {
      id: "price_1SdlZM3cVYZiLez6gO6iXkKd",
      name: "Ultimate",
      tagline: "Teams & power users",
      storage: "10 TB",
      price: 6999,
      period: "/yr",
      cta: "Choose 10 TB",
      features: ["Everything in Pro", "Version history", "Priority support"],
      popular: false,
    },
  ],
};

export function classNames(...cls) {
  return cls.filter(Boolean).join(" ");
}

export function Price({ value }) {
  return (
    <div className="flex items-baseline gap-1 my-4">
      <span className="text-xl font-medium text-gray-500">RS</span>
      <span className="text-5xl font-normal text-gray-900 tracking-tight">
        {value}
      </span>
    </div>
  );
}

export function PlanCard({ plan, onSelect, isCurrent }) {
  return (
    <div
      className={classNames(
        "relative flex flex-col p-8 bg-white rounded-3xl transition-all duration-200 border",
        plan.popular
          ? "border-blue-200 shadow-xl shadow-blue-900/5 ring-1 ring-blue-500/10 z-10"
          : "border-gray-200 shadow-sm hover:shadow-md"
      )}
    >
      {plan.popular && (
        <div className="absolute -top-3.5 right-6 bg-blue-100 px-3 py-1 text-xs font-medium text-[#0b57d0] rounded-full">
          Most Popular
        </div>
      )}

      {isCurrent && (
        <div className="absolute -top-3.5 left-6 bg-green-100 px-3 py-1 text-xs font-medium text-green-700 rounded-full">
          Current Plan
        </div>
      )}

      <div className="mb-2">
        <h3 className="text-2xl font-medium text-gray-900">{plan.name}</h3>
        <p className="mt-2 text-sm text-gray-500">{plan.tagline}</p>
      </div>

      <div className="inline-block mt-4 mb-2">
        <span className="bg-blue-50 text-[#0b57d0] px-3 py-1.5 text-sm font-medium rounded-lg">
          {plan.storage}
        </span>
      </div>

      <Price value={plan.price} />
      <span className="mb-8 text-sm text-gray-500 border-b border-gray-100 pb-6 block">
        {plan.period}
      </span>

      <ul className="mb-8 space-y-4 flex-1">
        {plan.features.map((f, i) => (
          <li key={i} className="flex items-start gap-3 text-gray-700">
            <div className="mt-0.5 w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
              <Check className="h-3 w-3 text-[#0b57d0]" strokeWidth={3} />
            </div>
            <span className="text-sm font-medium">{f}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={() => {
          if (isCurrent) {
            toast("You are already subscribed to this plan", {
              icon: 'ℹ️',
            });
            return;
          }
          onSelect?.(plan);
        }}
        className={classNames(
          "mt-auto cursor-pointer inline-flex w-full items-center justify-center px-6 py-3 text-sm font-medium transition-all duration-200 rounded-full",
          isCurrent
            ? "bg-green-50 text-green-700 border border-green-200"
            : plan.popular
            ? "bg-[#0b57d0] text-white hover:bg-[#0842a0] hover:shadow-md"
            : "bg-white text-[#0b57d0] border border-gray-300 hover:bg-blue-50"
        )}
      >
        {isCurrent ? "Active Plan" : plan.cta}
      </button>
    </div>
  );
}

export default function Plans() {
  const [mode, setMode] = useState("monthly");
  const [currentSub, setCurrentSub] = useState(null);
  const plans = PLAN_CATALOG[mode];

  useEffect(() => {
    const fetchCurrent = async () => {
      try {
        const sub = await getCurrentSubscription();
        setCurrentSub(sub);
      } catch (err) {
        console.error("Failed to fetch subscription", err);
      }
    };
    fetchCurrent();
  }, []);

  async function handleSelect(plan) {
    const data = await createSubscription(plan.id);
    window.location.href = data;
  }

  return (
    <div className="min-h-screen bg-[#f8fafd] text-gray-900 relative overflow-hidden font-sans pb-24">
      <div className="relative z-10 px-6 sm:px-10 pt-8 sm:pt-16 max-w-7xl mx-auto text-center">
        <header className="mb-12 flex flex-col items-center">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white border border-gray-200 rounded-full px-4 py-2 hover:bg-gray-50 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-[56px] font-normal tracking-tight leading-[1.1] mb-6 text-gray-900">
              Get more space for your files
            </h1>
            <p className="text-gray-500 text-lg sm:text-xl font-normal max-w-2xl mx-auto leading-relaxed">
              Find the perfect storage plan for your needs. Upgrade, downgrade, or cancel anytime.
            </p>
          </div>
        </header>

        {/* Tabs */}
        <div className="mb-16 flex justify-center">
          <div className="inline-flex bg-white border border-gray-200 rounded-full p-1 shadow-sm">
            <button
              onClick={() => setMode("monthly")}
              className={classNames(
                "px-8 py-2.5 text-sm font-medium transition-all duration-200 rounded-full",
                mode === "monthly"
                  ? "bg-blue-50 text-[#0b57d0]"
                  : "bg-transparent text-gray-600 hover:text-gray-900"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setMode("yearly")}
              className={classNames(
                "px-8 py-2.5 text-sm font-medium transition-all duration-200 rounded-full flex items-center gap-2",
                mode === "yearly"
                  ? "bg-blue-50 text-[#0b57d0]"
                  : "bg-transparent text-gray-600 hover:text-gray-900"
              )}
            >
              Yearly
              <span
                className={classNames(
                  "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide",
                  mode === "yearly" ? "bg-white text-blue-700 shadow-sm" : "bg-gray-100 text-gray-600"
                )}
              >
                Save 16%
              </span>
            </button>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3 items-stretch max-w-6xl mx-auto text-left">
          {plans.map((plan, index) => (
            <PlanCard
              key={`${mode}-${plan.name}-${index}`}
              plan={plan}
              onSelect={handleSelect}
              isCurrent={currentSub?.priceId === plan.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
