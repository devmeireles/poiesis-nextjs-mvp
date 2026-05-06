"use client";

import { DestinationCard, DestinationFilterBar } from "@/components/molecules";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { DestinationFilters, DestinationWithTags } from "@/data/contracts/travel";
import type { DestinationTag } from "@/schemas/travel";

export interface DestinationExplorerProps {
  destinations: DestinationWithTags[];
  tags: DestinationTag[];
  filters: DestinationFilters;
  regions: string[];
  seasons: string[];
  onFiltersChange: (filters: DestinationFilters) => void;
  savedDestinationIds?: string[];
  onToggleSaved?: (destinationId: string) => void;
}

export function DestinationExplorer({
  destinations,
  tags,
  filters,
  regions,
  seasons,
  onFiltersChange,
  savedDestinationIds = [],
  onToggleSaved
}: DestinationExplorerProps) {
  return (
    <div className="space-y-6">
      <DestinationFilterBar filters={filters} tags={tags} regions={regions} seasons={seasons} onChange={onFiltersChange} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-normal">Destination explorer</h2>
          <p className="text-sm text-muted-foreground">
            Filter by region, budget, climate, trip style, tags, and best season.
          </p>
        </div>
        <p className="text-sm font-medium text-primary">{destinations.length} published destinations</p>
      </div>
      {destinations.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              saved={savedDestinationIds.includes(destination.id)}
              onToggleSaved={onToggleSaved}
            />
          ))}
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No destinations match those filters</CardTitle>
            <CardDescription>Clear one or two filters to compare a broader set of published routes.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Search also checks destination highlights, country, region, and tag names.
          </CardContent>
        </Card>
      )}
    </div>
  );
}
