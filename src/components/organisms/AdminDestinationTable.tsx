"use client";

import * as React from "react";
import { Archive, CheckCircle2, Edit3, PlusCircle } from "lucide-react";
import { DestinationTagBadge } from "@/components/atoms";
import { AdminStatusToolbar } from "@/components/molecules";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { AdminDestinationFilters, DestinationWithTags } from "@/data/contracts/travel";
import type {
  BudgetTierValue,
  CreateDestinationInput,
  DestinationStatus,
  DestinationTag,
  UpdateDestinationInput
} from "@/schemas/travel";

export interface AdminDestinationTableProps {
  destinations: DestinationWithTags[];
  tags: DestinationTag[];
  filters: AdminDestinationFilters;
  regions: string[];
  onFiltersChange: (filters: AdminDestinationFilters) => void;
  onCreateDestination: (input: CreateDestinationInput) => void;
  onUpdateDestination: (input: UpdateDestinationInput) => void;
  onPublishDestination: (destinationId: string) => void;
  onArchiveDestination: (destinationId: string) => void;
}

interface DestinationFormState {
  id?: string;
  name: string;
  country: string;
  region: string;
  summary: string;
  description: string;
  priceTier: BudgetTierValue;
  climate: string;
  bestMonths: string;
  averageDailyBudget: number;
  idealTripLengthDays: number;
  imageLabel: string;
  status: DestinationStatus;
  tagIds: string[];
  highlights: string;
  idealTraveler: string;
  sampleItinerary: string;
  adminNotes: string;
}

const emptyForm: DestinationFormState = {
  name: "",
  country: "",
  region: "",
  summary: "",
  description: "",
  priceTier: "moderate",
  climate: "mild coastal",
  bestMonths: "April, May, September",
  averageDailyBudget: 180,
  idealTripLengthDays: 7,
  imageLabel: "lisbon",
  status: "draft",
  tagIds: [],
  highlights: "Arrival neighborhood walk\nFood market morning\nScenic day trip",
  idealTraveler: "",
  sampleItinerary: "Arrive and settle in\nTour key neighborhoods\nHold one flexible day",
  adminNotes: ""
};

const statusVariant: Record<DestinationStatus, BadgeProps["variant"]> = {
  published: "success",
  draft: "warning",
  archived: "muted"
};

function splitLines(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitComma(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function toForm(destination: DestinationWithTags): DestinationFormState {
  return {
    id: destination.id,
    name: destination.name,
    country: destination.country,
    region: destination.region,
    summary: destination.summary,
    description: destination.description,
    priceTier: destination.priceTier,
    climate: destination.climate,
    bestMonths: destination.bestMonths.join(", "),
    averageDailyBudget: destination.averageDailyBudget,
    idealTripLengthDays: destination.idealTripLengthDays,
    imageLabel: destination.imageLabel,
    status: destination.status,
    tagIds: destination.tagIds,
    highlights: destination.highlights.map((highlight) => highlight.title).join("\n"),
    idealTraveler: destination.idealTraveler,
    sampleItinerary: destination.sampleItinerary.join("\n"),
    adminNotes: destination.adminNotes
  };
}

function toInput(form: DestinationFormState): CreateDestinationInput {
  const baseId = form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const highlightLines = splitLines(form.highlights);
  const itineraryLines = splitLines(form.sampleItinerary);

  return {
    name: form.name,
    country: form.country,
    region: form.region,
    summary: form.summary,
    description: form.description,
    priceTier: form.priceTier,
    climate: form.climate,
    bestMonths: splitComma(form.bestMonths),
    averageDailyBudget: form.averageDailyBudget,
    idealTripLengthDays: form.idealTripLengthDays,
    imageLabel: form.imageLabel,
    status: form.status,
    tagIds: form.tagIds,
    highlights: (highlightLines.length > 0 ? highlightLines : ["Orientation walk"]).map((title, index) => ({
      id: `hl-${baseId || "new"}-${index + 1}`,
      title,
      description: `${title} planned as a practical itinerary highlight.`,
      day: index + 1,
      durationHours: 3
    })),
    idealTraveler: form.idealTraveler || "Travelers who fit the selected tags and budget metadata.",
    sampleItinerary: itineraryLines.length > 0 ? itineraryLines : ["Arrive and settle in", "Explore with a local guide"],
    adminNotes: form.adminNotes
  };
}

export function AdminDestinationTable({
  destinations,
  tags,
  filters,
  regions,
  onFiltersChange,
  onCreateDestination,
  onUpdateDestination,
  onPublishDestination,
  onArchiveDestination
}: AdminDestinationTableProps) {
  const [form, setForm] = React.useState<DestinationFormState>(emptyForm);
  const editing = Boolean(form.id);

  function updateForm<K extends keyof DestinationFormState>(key: K, value: DestinationFormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function toggleTag(tagId: string) {
    const tagIds = form.tagIds.includes(tagId) ? form.tagIds.filter((id) => id !== tagId) : [...form.tagIds, tagId];
    updateForm("tagIds", tagIds);
  }

  return (
    <div className="space-y-6">
      <AdminStatusToolbar
        mode="destinations"
        destinationFilters={filters}
        onDestinationChange={onFiltersChange}
        regions={regions}
        tagOptions={tags.map((tag) => ({ id: tag.id, name: tag.name }))}
      />

      <Card>
        <CardHeader>
          <CardTitle>{editing ? "Edit destination" : "Create destination"}</CardTitle>
          <CardDescription>
            Manage travel metadata, tags, itinerary highlights, status, and admin notes from one panel.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              const input = toInput(form);
              if (form.id) {
                onUpdateDestination({ ...input, id: form.id });
              } else {
                onCreateDestination(input);
              }
              setForm(emptyForm);
            }}
          >
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="destination-name">Name</Label>
                <Input id="destination-name" value={form.name} onChange={(event) => updateForm("name", event.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="destination-status">Status</Label>
                <Select id="destination-status" value={form.status} onChange={(event) => updateForm("status", event.target.value as DestinationStatus)}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Input id="country" value={form.country} onChange={(event) => updateForm("country", event.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="region">Region</Label>
                <Input id="region" value={form.region} onChange={(event) => updateForm("region", event.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image-label">Image label</Label>
                <Input id="image-label" value={form.imageLabel} onChange={(event) => updateForm("imageLabel", event.target.value)} required />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="summary">Summary</Label>
                <Textarea id="summary" value={form.summary} onChange={(event) => updateForm("summary", event.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Long description</Label>
                <Textarea id="description" value={form.description} onChange={(event) => updateForm("description", event.target.value)} required />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-5">
              <div className="space-y-2">
                <Label htmlFor="priceTier">Price tier</Label>
                <Select id="priceTier" value={form.priceTier} onChange={(event) => updateForm("priceTier", event.target.value as BudgetTierValue)}>
                  <option value="value">Value</option>
                  <option value="moderate">Moderate</option>
                  <option value="flexible">Flexible</option>
                  <option value="premium">Premium</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="climate">Climate</Label>
                <Input id="climate" value={form.climate} onChange={(event) => updateForm("climate", event.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bestMonths">Best months</Label>
                <Input id="bestMonths" value={form.bestMonths} onChange={(event) => updateForm("bestMonths", event.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dailyBudget">Daily budget</Label>
                <Input
                  id="dailyBudget"
                  type="number"
                  min={1}
                  value={form.averageDailyBudget}
                  onChange={(event) => updateForm("averageDailyBudget", Number(event.target.value))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tripLength">Ideal days</Label>
                <Input
                  id="tripLength"
                  type="number"
                  min={2}
                  value={form.idealTripLengthDays}
                  onChange={(event) => updateForm("idealTripLengthDays", Number(event.target.value))}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Assigned tags</Label>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => {
                  const selected = form.tagIds.includes(tag.id);
                  return (
                    <button
                      key={tag.id}
                      type="button"
                      className={selected ? "rounded-sm ring-2 ring-ring" : "rounded-sm opacity-80"}
                      onClick={() => toggleTag(tag.id)}
                    >
                      <DestinationTagBadge tag={tag} />
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="highlights">Itinerary highlights</Label>
                <Textarea id="highlights" value={form.highlights} onChange={(event) => updateForm("highlights", event.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="idealTraveler">Ideal traveler fit</Label>
                <Textarea id="idealTraveler" value={form.idealTraveler} onChange={(event) => updateForm("idealTraveler", event.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sampleItinerary">Sample itinerary</Label>
                <Textarea id="sampleItinerary" value={form.sampleItinerary} onChange={(event) => updateForm("sampleItinerary", event.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="adminNotes">Admin notes</Label>
              <Textarea id="adminNotes" value={form.adminNotes} onChange={(event) => updateForm("adminNotes", event.target.value)} />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" variant="accent">
                <PlusCircle className="h-4 w-4" aria-hidden="true" />
                {editing ? "Save destination" : "Create destination"}
              </Button>
              {editing ? (
                <Button type="button" variant="ghost" onClick={() => setForm(emptyForm)}>
                  Cancel edit
                </Button>
              ) : undefined}
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Destination catalog</CardTitle>
          <CardDescription>Search, publish, archive, and edit all route metadata.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-max text-left text-sm">
            <thead className="border-b text-xs uppercase text-muted-foreground">
              <tr>
                <th className="py-3 pr-4 font-semibold">Destination</th>
                <th className="py-3 pr-4 font-semibold">Status</th>
                <th className="py-3 pr-4 font-semibold">Metadata</th>
                <th className="py-3 pr-4 font-semibold">Tags</th>
                <th className="py-3 pr-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {destinations.map((destination) => (
                <tr key={destination.id} className="align-top">
                  <td className="py-4 pr-4">
                    <div className="font-semibold">{destination.name}</div>
                    <div className="text-muted-foreground">
                      {destination.region} · {destination.country}
                    </div>
                    <div className="mt-1 max-w-md text-muted-foreground">{destination.summary}</div>
                  </td>
                  <td className="py-4 pr-4">
                    <Badge variant={statusVariant[destination.status]}>{destination.status}</Badge>
                  </td>
                  <td className="py-4 pr-4 text-muted-foreground">
                    <div>{destination.priceTier} budget</div>
                    <div>${destination.averageDailyBudget}/day</div>
                    <div>{destination.idealTripLengthDays} days</div>
                  </td>
                  <td className="py-4 pr-4">
                    <div className="flex max-w-md flex-wrap gap-2">
                      {destination.tags.map((tag) => (
                        <DestinationTagBadge key={tag.id} tag={tag} />
                      ))}
                    </div>
                  </td>
                  <td className="py-4 pr-4">
                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" size="sm" onClick={() => setForm(toForm(destination))}>
                        <Edit3 className="h-4 w-4" aria-hidden="true" />
                        Edit
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        disabled={destination.status === "published"}
                        onClick={() => onPublishDestination(destination.id)}
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Publish
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={destination.status === "archived"}
                        onClick={() => onArchiveDestination(destination.id)}
                      >
                        <Archive className="h-4 w-4" aria-hidden="true" />
                        Archive
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
