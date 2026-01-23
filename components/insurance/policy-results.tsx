"use client";

import { useFormContext } from "@/lib/form-context";
import { getRecommendedPolicy, getAllPolicies } from "@/lib/policy-utils";
import { PolicyCard } from "./policy-card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useState } from "react";

interface PolicyResultsProps {
  onBack: () => void;
}

export function PolicyResults({ onBack }: PolicyResultsProps) {
  const { formData, resetForm } = useFormContext();
  const [selectedPolicy, setSelectedPolicy] = useState<string | null>(null);

  const recommendedPolicy = getRecommendedPolicy(formData);
  const allPolicies = getAllPolicies();

  const handleSelectPolicy = (policyName: string) => {
    setSelectedPolicy(policyName);
  };

  if (selectedPolicy) {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-success" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
          Congratulations!
        </h2>
        <p className="text-muted-foreground mb-2">
          You have selected the <strong>{selectedPolicy}</strong> plan.
        </p>
        <p className="text-muted-foreground mb-8">
          Our team will contact you shortly with the next steps.
        </p>
        <Button onClick={resetForm} variant="outline">
          Start New Application
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-foreground">
            Your Policy Recommendations
          </h2>
          <p className="text-muted-foreground text-sm md:text-base">
            Based on your profile, we recommend the following plans
          </p>
        </div>
      </div>

      <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
        <p className="text-sm text-foreground">
          <strong>Based on your assessment:</strong> Considering your monthly
          income of{" "}
          <strong>
            {new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0,
            }).format(formData.workingInfo.monthlyIncome)}
          </strong>
          , age of <strong>{formData.personalInfo.age} years</strong>, and
          family composition, we recommend the{" "}
          <strong>{recommendedPolicy.name}</strong> plan for comprehensive
          coverage.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {allPolicies.map((policy) => (
          <PolicyCard
            key={policy.type}
            policy={policy}
            isRecommended={policy.type === recommendedPolicy.type}
            onSelect={() => handleSelectPolicy(policy.name)}
          />
        ))}
      </div>
    </div>
  );
}
