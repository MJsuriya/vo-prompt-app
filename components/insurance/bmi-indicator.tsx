"use client";

import { cn } from "@/lib/utils";
import { getBMICategory } from "@/lib/policy-utils";

interface BMIIndicatorProps {
  bmi: number;
}

export function BMIIndicator({ bmi }: BMIIndicatorProps) {
  const { category, status } = getBMICategory(bmi);

  const statusColors = {
    healthy: "bg-success text-success-foreground",
    warning: "bg-warning text-warning-foreground",
    danger: "bg-destructive text-destructive-foreground",
  };

  const statusBorders = {
    healthy: "border-success",
    warning: "border-warning",
    danger: "border-destructive",
  };

  const statusBg = {
    healthy: "bg-success/10",
    warning: "bg-warning/10",
    danger: "bg-destructive/10",
  };

  return (
    <div
      className={cn(
        "rounded-lg border-2 p-4 transition-all duration-300",
        statusBorders[status],
        statusBg[status]
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            Your BMI
          </p>
          <p className="text-2xl font-bold text-foreground">
            {bmi > 0 ? bmi : "--"}
          </p>
        </div>
        <div
          className={cn(
            "px-3 py-1 rounded-full text-sm font-medium",
            statusColors[status]
          )}
        >
          {category}
        </div>
      </div>
      <div className="mt-3">
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className={cn(
              "h-full transition-all duration-500 rounded-full",
              status === "healthy"
                ? "bg-success"
                : status === "warning"
                  ? "bg-warning"
                  : "bg-destructive"
            )}
            style={{ width: `${Math.min((bmi / 40) * 100, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>Underweight</span>
          <span>Healthy</span>
          <span>Overweight</span>
          <span>Obese</span>
        </div>
      </div>
    </div>
  );
}
