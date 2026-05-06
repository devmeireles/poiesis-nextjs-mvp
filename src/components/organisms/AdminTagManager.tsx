"use client";

import * as React from "react";
import { Archive, Edit3, Tags } from "lucide-react";
import { DestinationTagBadge } from "@/components/atoms";
import { AdminStatusToolbar, TagEditorForm } from "@/components/molecules";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { TagFilters } from "@/data/contracts/travel";
import type { CreateDestinationTagInput, DestinationTag, TagCategory, UpdateDestinationTagInput } from "@/schemas/travel";

export interface AdminTagManagerProps {
  tags: DestinationTag[];
  filters: TagFilters;
  onFiltersChange: (filters: TagFilters) => void;
  onCreateTag: (input: CreateDestinationTagInput) => void;
  onUpdateTag: (input: UpdateDestinationTagInput) => void;
  onArchiveTag: (tagId: string) => void;
}

const categoryOrder: TagCategory[] = ["travel-style", "interest", "climate", "pace", "season", "accessibility", "audience", "accommodation"];

export function AdminTagManager({
  tags,
  filters,
  onFiltersChange,
  onCreateTag,
  onUpdateTag,
  onArchiveTag
}: AdminTagManagerProps) {
  const [editingTag, setEditingTag] = React.useState<DestinationTag | undefined>(undefined);

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AdminStatusToolbar mode="tags" tagFilters={filters} onTagChange={onFiltersChange} />
        </div>
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Tag editor</CardTitle>
            <CardDescription>Create controlled labels or edit the selected tag.</CardDescription>
          </CardHeader>
          <CardContent>
            <TagEditorForm
              tag={editingTag}
              onSubmit={(input) => {
                if (input.id) {
                  onUpdateTag(input as UpdateDestinationTagInput);
                  setEditingTag(undefined);
                } else {
                  onCreateTag(input);
                }
              }}
              submitLabel={editingTag ? "Update tag" : "Create tag"}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4">
        {categoryOrder.map((category) => {
          const groupedTags = tags.filter((tag) => tag.category === category);
          if (groupedTags.length === 0) {
            return undefined;
          }

          return (
            <Card key={category}>
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <CardTitle className="capitalize">{category.replace("-", " ")}</CardTitle>
                    <CardDescription>{groupedTags.length} reusable matching tags</CardDescription>
                  </div>
                  <Tags className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
              </CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {groupedTags.map((tag) => (
                  <div key={tag.id} className="rounded-lg border bg-surface p-4">
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <DestinationTagBadge tag={tag} />
                      <span className="text-xs font-semibold text-muted-foreground">{tag.usageCount} uses</span>
                    </div>
                    <p className="min-h-12 text-sm leading-6 text-muted-foreground">{tag.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button variant="outline" size="sm" onClick={() => setEditingTag(tag)}>
                        <Edit3 className="h-4 w-4" aria-hidden="true" />
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={!tag.active}
                        onClick={() => onArchiveTag(tag.id)}
                        title={tag.usageCount > 0 ? "Assigned tags are archived instead of deleted." : "Archive tag"}
                      >
                        <Archive className="h-4 w-4" aria-hidden="true" />
                        {tag.active ? "Archive" : "Archived"}
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
