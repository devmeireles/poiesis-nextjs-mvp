import type * as React from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface MatchScoreBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  score: number;
  label?: string;
}

export function MatchScoreBadge({ score, label = "match", className, ...props }: MatchScoreBadgeProps) {
  const safeScore = Math.max(0, Math.min(100, score));

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-md border border-info/30 bg-info/10 px-3 py-2 text-sm font-semibold text-info",
        className
      )}
      aria-label={`${safeScore}% ${label}`}
      {...props}
    >
      <Sparkles className="h-4 w-4" aria-hidden="true" />
      <span>{safeScore}%</span>
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}
