"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import type { AdminDestinationFilters, TagFilters } from "@/data/contracts/travel";

export interface AdminStatusToolbarProps {
  mode: "destinations" | "tags";
  destinationFilters?: AdminDestinationFilters;
  tagFilters?: TagFilters;
  regions?: string[];
  tagOptions?: Array<{ id: string; name: string }>;
  onDestinationChange?: (filters: AdminDestinationFilters) => void;
  onTagChange?: (filters: TagFilters) => void;
}

export function AdminStatusToolbar({
  mode,
  destinationFilters = {},
  tagFilters = {},
  regions = [],
  tagOptions = [],
  onDestinationChange,
  onTagChange
}: AdminStatusToolbarProps) {
  if (mode === "tags") {
    return (
      <div className="grid gap-3 rounded-lg border bg-surface p-4 shadow-card md:grid-cols-3">
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="tag-search">Search tags</Label>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <Input
              id="tag-search"
              className="pl-9"
              value={tagFilters.search ?? ""}
              onChange={(event) => onTagChange?.({ ...tagFilters, search: event.target.value })}
              placeholder="Tag name or purpose"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="tag-category">Category</Label>
          <Select
            id="tag-category"
            value={tagFilters.category ?? "all"}
            onChange={(event) => onTagChange?.({ ...tagFilters, category: event.target.value as TagFilters["category"] })}
          >
            <option value="all">All categories</option>
            <option value="travel-style">Travel style</option>
            <option value="interest">Interest</option>
            <option value="climate">Climate</option>
            <option value="pace">Pace</option>
            <option value="season">Season</option>
            <option value="accessibility">Accessibility</option>
            <option value="audience">Audience</option>
            <option value="accommodation">Accommodation</option>
          </Select>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-3 rounded-lg border bg-surface p-4 shadow-card md:grid-cols-4">
      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="admin-destination-search">Search destinations</Label>
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <Input
            id="admin-destination-search"
            className="pl-9"
            value={destinationFilters.search ?? ""}
            onChange={(event) => onDestinationChange?.({ ...destinationFilters, search: event.target.value })}
            placeholder="Destination, country, region"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="admin-status">Status</Label>
        <Select
          id="admin-status"
          value={destinationFilters.status ?? "all"}
          onChange={(event) => onDestinationChange?.({ ...destinationFilters, status: event.target.value as AdminDestinationFilters["status"] })}
        >
          <option value="all">All status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="archived">Archived</option>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="admin-region">Region</Label>
        <Select
          id="admin-region"
          value={destinationFilters.region ?? "all"}
          onChange={(event) => onDestinationChange?.({ ...destinationFilters, region: event.target.value })}
        >
          <option value="all">All regions</option>
          {regions.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="admin-tag">Tag</Label>
        <Select
          id="admin-tag"
          value={destinationFilters.tagId ?? "all"}
          onChange={(event) => onDestinationChange?.({ ...destinationFilters, tagId: event.target.value })}
        >
          <option value="all">All tags</option>
          {tagOptions.map((tag) => (
            <option key={tag.id} value={tag.id}>
              {tag.name}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}
