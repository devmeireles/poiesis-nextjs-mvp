import type * as React from "react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export interface ProfileCompletenessProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  compact?: boolean;
}

export function ProfileCompleteness({ value, compact = false, className, ...props }: ProfileCompletenessProps) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div className={cn("space-y-2", className)} {...props}>
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-medium">{compact ? "Profile" : "Profile completeness"}</span>
        <span className="font-semibold text-primary">{safeValue}%</span>
      </div>
      <Progress value={safeValue} label="Profile completeness" />
    </div>
  );
}
