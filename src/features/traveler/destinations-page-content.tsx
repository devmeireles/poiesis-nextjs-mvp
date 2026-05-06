"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { DestinationExplorer, SiteShell } from "@/components/organisms";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCurrentTravelerProfile, useDestinationTags, usePublishedDestinations, useToggleSavedDestination } from "@/data/hooks";
import type { DestinationFilters } from "@/data/contracts/travel";

function filtersFromParams(params: URLSearchParams): DestinationFilters {
  return {
    search: params.get("search") ?? undefined,
    region: params.get("region") ?? undefined,
    budgetTier: (params.get("budget") as DestinationFilters["budgetTier"]) ?? undefined,
    climate: (params.get("climate") as DestinationFilters["climate"]) ?? undefined,
    tripStyle: (params.get("style") as DestinationFilters["tripStyle"]) ?? undefined,
    tagId: params.get("tag") ?? undefined,
    season: params.get("season") ?? undefined
  };
}

export function DestinationsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const filters = React.useMemo(() => filtersFromParams(searchParams), [searchParams]);
  const destinationsQuery = usePublishedDestinations(filters);
  const allDestinationsQuery = usePublishedDestinations();
  const tagsQuery = useDestinationTags({ activeOnly: true });
  const profileQuery = useCurrentTravelerProfile();
  const toggleSaved = useToggleSavedDestination();
  const regions = React.useMemo(
    () => [...new Set((allDestinationsQuery.data ?? []).map((destination) => destination.region))].sort(),
    [allDestinationsQuery.data]
  );
  const seasons = React.useMemo(
    () => [...new Set((allDestinationsQuery.data ?? []).flatMap((destination) => destination.bestMonths))].sort(),
    [allDestinationsQuery.data]
  );

  function updateFilters(nextFilters: DestinationFilters) {
    const params = new URLSearchParams();
    if (nextFilters.search) params.set("search", nextFilters.search);
    if (nextFilters.region && nextFilters.region !== "all") params.set("region", nextFilters.region);
    if (nextFilters.budgetTier && nextFilters.budgetTier !== "all") params.set("budget", nextFilters.budgetTier);
    if (nextFilters.climate && nextFilters.climate !== "all") params.set("climate", nextFilters.climate);
    if (nextFilters.tripStyle && nextFilters.tripStyle !== "all") params.set("style", nextFilters.tripStyle);
    if (nextFilters.tagId && nextFilters.tagId !== "all") params.set("tag", nextFilters.tagId);
    if (nextFilters.season && nextFilters.season !== "all") params.set("season", nextFilters.season);
    const query = params.toString();
    router.push(query ? `/destinations?${query}` : "/destinations");
  }

  return (
    <SiteShell>
      <main className="container space-y-6 py-8">
        <div>
          <p className="text-sm font-semibold text-primary">Destination catalog</p>
          <h1 className="text-3xl font-semibold tracking-normal md:text-4xl">Browse published travel ideas</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Compare regions, budget tiers, climates, travel styles, tags, and best seasons with shareable URL filters.
          </p>
        </div>
        {destinationsQuery.data ? (
          <DestinationExplorer
            destinations={destinationsQuery.data}
            tags={tagsQuery.data ?? []}
            filters={filters}
            regions={regions}
            seasons={seasons}
            onFiltersChange={updateFilters}
            savedDestinationIds={profileQuery.data?.savedDestinationIds ?? []}
            onToggleSaved={(destinationId) => toggleSaved.mutate(destinationId)}
          />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Loading destinations</CardTitle>
              <CardDescription>Fetching published destination metadata from the service adapter.</CardDescription>
            </CardHeader>
          </Card>
        )}
      </main>
    </SiteShell>
  );
}
