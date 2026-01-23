"use client";

import { useState } from "react";
import { useFormContext } from "@/lib/form-context";
import { StepProgress } from "./step-progress";
import { PersonalInfoForm } from "./personal-info-form";
import { MedicalHistoryForm } from "./medical-history-form";
import { WorkingInfoForm } from "./working-info-form";
import { PolicyResults } from "./policy-results";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function InsuranceFormWizard() {
  const { currentStep, setCurrentStep, formData } = useFormContext();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const totalSteps = 3;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setShowResults(true);
  };

  const handleBackToForm = () => {
    setShowResults(false);
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return (
          formData.personalInfo.name &&
          formData.personalInfo.dob &&
          formData.personalInfo.height > 0 &&
          formData.personalInfo.weight > 0
        );
      case 2:
        return formData.medicalHistory.bloodGroup !== "";
      case 3:
        return (
          formData.workingInfo.companyName &&
          formData.workingInfo.monthlyIncome > 0
        );
      default:
        return false;
    }
  };

  if (showResults) {
    return <PolicyResults onBack={handleBackToForm} />;
  }

  return (
    <div className="space-y-8">
      <StepProgress currentStep={currentStep} totalSteps={totalSteps} />

      <div
        className={cn(
          "transition-all duration-300 ease-in-out",
          "min-h-[400px]"
        )}
      >
        {currentStep === 1 && <PersonalInfoForm />}
        {currentStep === 2 && <MedicalHistoryForm />}
        {currentStep === 3 && <WorkingInfoForm />}
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-border">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 1}
          className="gap-2 bg-transparent"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Back</span>
        </Button>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          Step {currentStep} of {totalSteps}
        </div>

        {currentStep < totalSteps ? (
          <Button onClick={handleNext} disabled={!isStepValid()} className="gap-2">
            <span className="hidden sm:inline">Next</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={!isStepValid() || isSubmitting}
            className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="hidden sm:inline">Processing...</span>
              </>
            ) : (
              <span>Submit</span>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
