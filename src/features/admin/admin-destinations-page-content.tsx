"use client";

import * as React from "react";
import { AdminDestinationTable, AdminShell } from "@/components/organisms";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  useAdminDestinations,
  useArchiveDestination,
  useCreateDestination,
  useDestinationTags,
  usePublishDestination,
  useUpdateDestination
} from "@/data/hooks";
import type { AdminDestinationFilters } from "@/data/contracts/travel";

export function AdminDestinationsPageContent() {
  const [filters, setFilters] = React.useState<AdminDestinationFilters>({});
  const destinationsQuery = useAdminDestinations(filters);
  const allDestinationsQuery = useAdminDestinations();
  const tagsQuery = useDestinationTags({ activeOnly: true });
  const createDestination = useCreateDestination();
  const updateDestination = useUpdateDestination();
  const publishDestination = usePublishDestination();
  const archiveDestination = useArchiveDestination();
  const regions = React.useMemo(
    () => [...new Set((allDestinationsQuery.data ?? []).map((destination) => destination.region))].sort(),
    [allDestinationsQuery.data]
  );

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold text-secondary">Catalog management</p>
          <h1 className="text-3xl font-semibold tracking-normal md:text-4xl">Admin destination manager</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Create, edit, publish, archive, tag, and document destination routes for matching quality.
          </p>
        </div>
        {destinationsQuery.data && tagsQuery.data ? (
          <AdminDestinationTable
            destinations={destinationsQuery.data}
            tags={tagsQuery.data}
            filters={filters}
            regions={regions}
            onFiltersChange={setFilters}
            onCreateDestination={(input) => createDestination.mutate(input)}
            onUpdateDestination={(input) => updateDestination.mutate(input)}
            onPublishDestination={(destinationId) => publishDestination.mutate(destinationId)}
            onArchiveDestination={(destinationId) => archiveDestination.mutate(destinationId)}
          />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Loading destination manager</CardTitle>
              <CardDescription>Fetching destinations and active tags.</CardDescription>
            </CardHeader>
          </Card>
        )}
      </div>
    </AdminShell>
  );
}
