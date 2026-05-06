import type * as React from "react";
import { CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SeasonPillProps extends React.HTMLAttributes<HTMLDivElement> {
  months: string[];
}

export function SeasonPill({ months, className, ...props }: SeasonPillProps) {
  return (
    <div className={cn("inline-flex items-center gap-2 rounded-sm bg-muted px-3 py-1.5 text-sm", className)} {...props}>
      <CalendarDays className="h-4 w-4 text-primary" aria-hidden="true" />
      <span>{months.slice(0, 3).join(", ")}</span>
    </div>
  );
}
