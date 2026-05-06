import type * as React from "react";
import Link from "next/link";
import { ArrowRight, Bookmark } from "lucide-react";
import { BudgetTier, DestinationTagBadge, MatchScoreBadge, SeasonPill } from "@/components/atoms";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { DestinationWithTags, SuggestionWithDestination } from "@/data/contracts/travel";

export interface DestinationCardProps extends React.HTMLAttributes<HTMLDivElement> {
  destination: DestinationWithTags;
  suggestion?: SuggestionWithDestination;
  saved?: boolean;
  onToggleSaved?: (destinationId: string) => void;
  dense?: boolean;
}

export function DestinationCard({
  destination,
  suggestion,
  saved = false,
  onToggleSaved,
  dense = false,
  className,
  ...props
}: DestinationCardProps) {
  return (
    <Card className={cn("overflow-hidden", className)} {...props}>
      <div className={cn("destination-visual rounded-none border-x-0 border-t-0", dense ? "min-h-0" : "")} data-scene={destination.imageLabel}>
        <span className="scene-label">{destination.name}</span>
      </div>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <CardTitle>{destination.name}</CardTitle>
            <p className="text-sm text-muted-foreground">
              {destination.region} · {destination.country}
            </p>
          </div>
          {suggestion ? <MatchScoreBadge score={suggestion.matchScore} label="match" /> : undefined}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-6 text-muted-foreground">{destination.summary}</p>
        <div className="flex flex-wrap gap-2">
          {destination.tags.slice(0, 4).map((tag) => (
            <DestinationTagBadge key={tag.id} tag={tag} />
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <BudgetTier value={destination.priceTier} dailyBudget={destination.averageDailyBudget} />
          <SeasonPill months={destination.bestMonths} />
        </div>
      </CardContent>
      <CardFooter className="justify-between gap-3">
        <Link className={buttonVariants({ variant: "outline", size: "sm" })} href={`/destinations/${destination.id}`}>
          Details
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        {onToggleSaved ? (
          <button
            className={buttonVariants({ variant: saved ? "secondary" : "ghost", size: "sm" })}
            onClick={() => onToggleSaved(destination.id)}
            type="button"
          >
            <Bookmark className="h-4 w-4" aria-hidden="true" />
            {saved ? "Saved" : "Save"}
          </button>
        ) : undefined}
      </CardFooter>
    </Card>
  );
}
