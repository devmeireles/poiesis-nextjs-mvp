"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { CreateDestinationTagInput, DestinationTag, TagCategory, TagColorIntent } from "@/schemas/travel";

export interface TagEditorFormProps {
  tag?: DestinationTag;
  onSubmit: (input: CreateDestinationTagInput & { id?: string }) => void;
  submitLabel?: string;
}

const categories: TagCategory[] = ["travel-style", "interest", "climate", "pace", "season", "accessibility", "audience", "accommodation"];
const colorIntents: TagColorIntent[] = ["primary", "accent", "info", "success", "warning", "secondary", "muted"];

export function TagEditorForm({ tag, onSubmit, submitLabel = tag ? "Update tag" : "Create tag" }: TagEditorFormProps) {
  const [name, setName] = React.useState(tag?.name ?? "");
  const [category, setCategory] = React.useState<TagCategory>(tag?.category ?? "interest");
  const [description, setDescription] = React.useState(tag?.description ?? "");
  const [colorIntent, setColorIntent] = React.useState<TagColorIntent>(tag?.colorIntent ?? "primary");

  React.useEffect(() => {
    setName(tag?.name ?? "");
    setCategory(tag?.category ?? "interest");
    setDescription(tag?.description ?? "");
    setColorIntent(tag?.colorIntent ?? "primary");
  }, [tag]);

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({ id: tag?.id, name, category, description, colorIntent });
        if (!tag) {
          setName("");
          setDescription("");
        }
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="tag-name">Name</Label>
          <Input id="tag-name" value={name} onChange={(event) => setName(event.target.value)} required />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="tag-category-input">Category</Label>
          <Select
            id="tag-category-input"
            value={category}
            onChange={(event) => setCategory(event.target.value as TagCategory)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="tag-description">Description</Label>
        <Textarea id="tag-description" value={description} onChange={(event) => setDescription(event.target.value)} required />
      </div>
      <div className="grid gap-4 md:grid-cols-3 md:items-end">
        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="tag-color">Color intent</Label>
          <Select id="tag-color" value={colorIntent} onChange={(event) => setColorIntent(event.target.value as TagColorIntent)}>
            {colorIntents.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </div>
        <Button className="md:col-span-1" type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}
