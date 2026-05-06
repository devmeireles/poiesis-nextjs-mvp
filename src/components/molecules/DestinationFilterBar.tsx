"use client";

import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import type { DestinationFilters } from "@/data/contracts/travel";
import type { BudgetTierValue, ClimatePreference, DestinationTag, TripStyle } from "@/schemas/travel";

export interface DestinationFilterBarProps {
  filters: DestinationFilters;
  tags: DestinationTag[];
  regions: string[];
  seasons: string[];
  onChange: (filters: DestinationFilters) => void;
}

const budgetOptions: Array<BudgetTierValue | "all"> = ["all", "value", "moderate", "flexible", "premium"];
const climateOptions: Array<ClimatePreference | "all"> = ["all", "mild", "warm", "cool", "seasonal", "tropical"];
const tripStyleOptions: Array<TripStyle | "all"> = [
  "all",
  "adventure",
  "relaxation",
  "culture",
  "food",
  "nature",
  "nightlife",
  "family",
  "romantic",
  "walkable cities",
  "easy logistics"
];

export function DestinationFilterBar({ filters, tags, regions, seasons, onChange }: DestinationFilterBarProps) {
  return (
    <div className="rounded-lg border bg-surface p-4 shadow-card">
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-6">
        <div className="space-y-2 lg:col-span-2">
          <Label htmlFor="destination-search">Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <Input
              id="destination-search"
              className="pl-9"
              value={filters.search ?? ""}
              onChange={(event) => onChange({ ...filters, search: event.target.value })}
              placeholder="Name, country, highlight"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="region">Region</Label>
          <Select id="region" value={filters.region ?? "all"} onChange={(event) => onChange({ ...filters, region: event.target.value })}>
            <option value="all">All regions</option>
            {regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="budget">Budget</Label>
          <Select
            id="budget"
            value={filters.budgetTier ?? "all"}
            onChange={(event) => onChange({ ...filters, budgetTier: event.target.value as DestinationFilters["budgetTier"] })}
          >
            {budgetOptions.map((budget) => (
              <option key={budget} value={budget}>
                {budget === "all" ? "All budgets" : budget}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="climate">Climate</Label>
          <Select
            id="climate"
            value={filters.climate ?? "all"}
            onChange={(event) => onChange({ ...filters, climate: event.target.value as DestinationFilters["climate"] })}
          >
            {climateOptions.map((climate) => (
              <option key={climate} value={climate}>
                {climate === "all" ? "All climates" : climate}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="style">Style</Label>
          <Select
            id="style"
            value={filters.tripStyle ?? "all"}
            onChange={(event) => onChange({ ...filters, tripStyle: event.target.value as DestinationFilters["tripStyle"] })}
          >
            {tripStyleOptions.map((style) => (
              <option key={style} value={style}>
                {style === "all" ? "All styles" : style}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="tag">Tag</Label>
          <Select id="tag" value={filters.tagId ?? "all"} onChange={(event) => onChange({ ...filters, tagId: event.target.value })}>
            <option value="all">All tags</option>
            {tags.map((tag) => (
              <option key={tag.id} value={tag.id}>
                {tag.name}
              </option>
            ))}
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="season">Season</Label>
          <Select id="season" value={filters.season ?? "all"} onChange={(event) => onChange({ ...filters, season: event.target.value })}>
            <option value="all">All seasons</option>
            {seasons.map((season) => (
              <option key={season} value={season}>
                {season}
              </option>
            ))}
          </Select>
        </div>
        <div className="flex items-end">
          <Button variant="ghost" type="button" onClick={() => onChange({})}>
            <X className="h-4 w-4" aria-hidden="true" />
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
}
