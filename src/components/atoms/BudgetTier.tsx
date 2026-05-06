import type * as React from "react";
import { CircleDollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BudgetTierValue } from "@/schemas/travel";

const budgetLabels: Record<BudgetTierValue, string> = {
  value: "Value",
  moderate: "Moderate",
  flexible: "Flexible",
  premium: "Premium"
};

export interface BudgetTierProps extends React.HTMLAttributes<HTMLDivElement> {
  value: BudgetTierValue;
  dailyBudget?: number;
}

export function BudgetTier({ value, dailyBudget, className, ...props }: BudgetTierProps) {
  return (
    <div
      className={cn("inline-flex items-center gap-2 rounded-sm bg-travel-sand px-3 py-1.5 text-sm font-semibold", className)}
      {...props}
    >
      <CircleDollarSign className="h-4 w-4 text-accent" aria-hidden="true" />
      <span>{budgetLabels[value]}</span>
      {dailyBudget ? <span className="text-muted-foreground">${dailyBudget}/day</span> : undefined}
    </div>
  );
}
