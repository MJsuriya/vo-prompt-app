"use client";

import { cn } from "@/lib/utils";
import { User, HeartPulse, Briefcase, Check } from "lucide-react";

interface StepProgressProps {
  currentStep: number;
  totalSteps: number;
}

const steps = [
  { number: 1, title: "Personal Info", icon: User },
  { number: 2, title: "Medical History", icon: HeartPulse },
  { number: 3, title: "Working Info", icon: Briefcase },
];

export function StepProgress({ currentStep }: StepProgressProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                  currentStep > step.number
                    ? "bg-primary border-primary text-primary-foreground"
                    : currentStep === step.number
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-muted-foreground/30 bg-muted text-muted-foreground"
                )}
              >
                {currentStep > step.number ? (
                  <Check className="w-5 h-5 md:w-6 md:h-6" />
                ) : (
                  <step.icon className="w-5 h-5 md:w-6 md:h-6" />
                )}
              </div>
              <span
                className={cn(
                  "mt-2 text-xs md:text-sm font-medium text-center hidden sm:block",
                  currentStep >= step.number
                    ? "text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className="flex-1 mx-2 md:mx-4">
                <div
                  className={cn(
                    "h-1 rounded-full transition-all duration-500",
                    currentStep > step.number
                      ? "bg-primary"
                      : "bg-muted-foreground/20"
                  )}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
