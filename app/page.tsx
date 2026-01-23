"use client";

import { FormProvider } from "@/lib/form-context";
import { InsuranceFormWizard } from "@/components/insurance/insurance-form-wizard";
import { Header } from "@/components/insurance/header";

export default function Home() {
  return (
    <FormProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8 md:mb-12">
              <h1 className="text-2xl md:text-4xl font-bold text-foreground mb-3 text-balance">
                Find Your Perfect Health Insurance
              </h1>
              <p className="text-muted-foreground text-sm md:text-base max-w-lg mx-auto text-pretty">
                Answer a few questions about yourself and we&apos;ll recommend
                the best insurance policy tailored to your needs.
              </p>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
              <InsuranceFormWizard />
            </div>

            <p className="text-center text-xs text-muted-foreground mt-6">
              Your information is secure and will only be used for policy
              recommendations.
            </p>
          </div>
        </main>

        <footer className="border-t border-border py-6">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 MK Medical Insurance. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </FormProvider>
  );
}
