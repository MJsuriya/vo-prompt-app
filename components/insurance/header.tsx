"use client";

import { Shield } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <Shield className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-foreground">
              MK Medical Insurance
            </h1>
            <p className="text-xs text-muted-foreground">
              Your health, our priority
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
