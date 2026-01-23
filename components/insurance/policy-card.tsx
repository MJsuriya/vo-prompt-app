"use client";

import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/policy-utils";
import type { PolicyRecommendation } from "@/lib/types";
import { Check, Star, Shield, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PolicyCardProps {
  policy: PolicyRecommendation;
  isRecommended?: boolean;
  onSelect?: () => void;
}

const policyIcons = {
  basic: Shield,
  medium: Star,
  premium: Crown,
};

export function PolicyCard({ policy, isRecommended, onSelect }: PolicyCardProps) {
  const Icon = policyIcons[policy.type];

  return (
    <div
      className={cn(
        "relative rounded-xl border-2 p-6 transition-all duration-300 hover:shadow-lg",
        isRecommended
          ? "border-accent bg-accent/5 shadow-md scale-[1.02]"
          : "border-border bg-card hover:border-accent/50"
      )}
    >
      {isRecommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
            Recommended
          </span>
        </div>
      )}

      <div className="flex items-center gap-3 mb-4">
        <div
          className={cn(
            "w-12 h-12 rounded-lg flex items-center justify-center",
            policy.type === "premium"
              ? "bg-accent text-accent-foreground"
              : policy.type === "medium"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
          )}
        >
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-bold text-lg text-foreground">{policy.name}</h3>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            {policy.type} plan
          </p>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-foreground">
            {formatCurrency(policy.monthlyPremium)}
          </span>
          <span className="text-muted-foreground">/month</span>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Coverage up to {formatCurrency(policy.coverage)}
        </p>
      </div>

      <p className="text-sm text-muted-foreground mb-4">{policy.description}</p>

      <ul className="space-y-2 mb-6">
        {policy.features.slice(0, 5).map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm">
            <Check className="w-4 h-4 text-success mt-0.5 shrink-0" />
            <span className="text-foreground">{feature}</span>
          </li>
        ))}
        {policy.features.length > 5 && (
          <li className="text-sm text-muted-foreground pl-6">
            +{policy.features.length - 5} more benefits
          </li>
        )}
      </ul>

      <Button
        onClick={onSelect}
        className={cn(
          "w-full",
          isRecommended
            ? "bg-accent hover:bg-accent/90 text-accent-foreground"
            : ""
        )}
        variant={isRecommended ? "default" : "outline"}
      >
        {isRecommended ? "Select This Plan" : "View Details"}
      </Button>
    </div>
  );
}
