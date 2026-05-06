import type * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SuggestionReasonListProps extends React.HTMLAttributes<HTMLUListElement> {
  reasons: string[];
}

export function SuggestionReasonList({ reasons, className, ...props }: SuggestionReasonListProps) {
  return (
    <ul className={cn("space-y-2", className)} {...props}>
      {reasons.map((reason) => (
        <li key={reason} className="flex gap-2 text-sm leading-6 text-muted-foreground">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
          <span>{reason}</span>
        </li>
      ))}
    </ul>
  );
}
