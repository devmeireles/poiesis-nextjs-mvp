"use client";

import * as React from "react";
import { AdminShell, AdminTagManager } from "@/components/organisms";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useArchiveTag, useCreateTag, useDestinationTags, useUpdateTag } from "@/data/hooks";
import type { TagFilters } from "@/data/contracts/travel";

export function AdminTagsPageContent() {
  const [filters, setFilters] = React.useState<TagFilters>({ activeOnly: false });
  const tagsQuery = useDestinationTags(filters);
  const createTag = useCreateTag();
  const updateTag = useUpdateTag();
  const archiveTag = useArchiveTag();

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold text-secondary">Controlled vocabulary</p>
          <h1 className="text-3xl font-semibold tracking-normal md:text-4xl">Destination tag manager</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Create, edit, group, search, and archive matching tags. Assigned tags are archived instead of deleted.
          </p>
        </div>
        {tagsQuery.data ? (
          <AdminTagManager
            tags={tagsQuery.data}
            filters={filters}
            onFiltersChange={setFilters}
            onCreateTag={(input) => createTag.mutate(input)}
            onUpdateTag={(input) => updateTag.mutate(input)}
            onArchiveTag={(tagId) => archiveTag.mutate(tagId)}
          />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Loading tags</CardTitle>
              <CardDescription>Fetching destination tag fixtures through the service adapter.</CardDescription>
            </CardHeader>
          </Card>
        )}
      </div>
    </AdminShell>
  );
}
