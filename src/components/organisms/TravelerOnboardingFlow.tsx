"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { AlertCircle, CheckCircle2, PlaneTakeoff } from "lucide-react";
import { ProfileCompleteness } from "@/components/atoms";
import { PreferenceQuestionGroup } from "@/components/molecules";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useProfileDraftStore, type ProfileSectionId } from "@/features/traveler/profile-store";
import { cn } from "@/lib/utils";
import { travelPreferenceSchema, type TravelerProfile, type TravelPreference, type TripStyle } from "@/schemas/travel";

export interface TravelerOnboardingFlowProps {
  profile: TravelerProfile;
  onSubmit: (input: TravelPreference) => Promise<void> | void;
  saving?: boolean;
}

const sections: Array<{ id: ProfileSectionId; title: string; description: string }> = [
  {
    id: "basics",
    title: "Trip basics",
    description: "Origin, dates, duration, party size, and regions."
  },
  {
    id: "budget",
    title: "Budget and comfort",
    description: "Spend, lodging style, and date flexibility."
  },
  {
    id: "personality",
    title: "Travel personality",
    description: "Styles, interests, climate, and pace."
  },
  {
    id: "practical",
    title: "Practical needs",
    description: "Accessibility, dietary notes, and constraints."
  }
];

const tripStyles: TripStyle[] = [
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

function splitList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function TravelerOnboardingFlow({ profile, onSubmit, saving = false }: TravelerOnboardingFlowProps) {
  const { activeSection, setActiveSection, lastSavedAt, markSaved } = useProfileDraftStore();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isDirty }
  } = useForm<TravelPreference>({
    resolver: zodResolver(travelPreferenceSchema),
    defaultValues: profile
  });

  const selectedStyles = watch("travelStyles");
  const desiredRegions = watch("desiredRegions");
  const interests = watch("interests");

  function toggleTripStyle(style: TripStyle) {
    const next = selectedStyles.includes(style)
      ? selectedStyles.filter((item) => item !== style)
      : [...selectedStyles, style];
    setValue("travelStyles", next, { shouldDirty: true, shouldValidate: true });
  }

  const missingSections = [
    profile.profileCompleteness < 80 ? "Profile needs at least 80% completeness before suggestions unlock." : "",
    profile.accessibilityNeeds || profile.dietaryNotes || profile.travelConstraints
      ? ""
      : "Add practical notes, even if the answer is no special needs."
  ].filter(Boolean);

  return (
    <div className="grid gap-6 lg:grid-cols-4">
      <aside className="space-y-4">
        <Card>
          <CardHeader>
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <PlaneTakeoff className="h-5 w-5" aria-hidden="true" />
            </div>
            <CardTitle>{profile.name}'s trip profile</CardTitle>
            <CardDescription>
              Complete the profile once, then refine it as destination ideas get sharper.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <ProfileCompleteness value={profile.profileCompleteness} />
            {missingSections.length > 0 ? (
              <div className="rounded-md border border-warning/30 bg-warning/10 p-3 text-sm text-muted-foreground">
                <div className="mb-2 flex items-center gap-2 font-semibold text-foreground">
                  <AlertCircle className="h-4 w-4 text-warning" aria-hidden="true" />
                  Missing profile signals
                </div>
                <ul className="space-y-1">
                  {missingSections.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="flex items-center gap-2 rounded-md border border-success/30 bg-success/10 p-3 text-sm text-success">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Suggestions are unlocked.
              </div>
            )}
            <nav aria-label="Profile sections" className="grid gap-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  className={cn(
                    "rounded-sm px-3 py-2 text-left text-sm text-muted-foreground hover:bg-muted hover:text-foreground",
                    activeSection === section.id && "bg-muted text-foreground"
                  )}
                  onClick={() => setActiveSection(section.id)}
                  type="button"
                >
                  {section.title}
                </button>
              ))}
            </nav>
          </CardContent>
        </Card>
      </aside>

      <form
        className="space-y-5 lg:col-span-3"
        onSubmit={handleSubmit(async (input) => {
          await onSubmit(input);
          markSaved();
        })}
      >
        <PreferenceQuestionGroup
          title="Trip basics"
          description="Use concrete dates and party size so recommendations can explain timing and logistics."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="originCity">Origin city</Label>
              <Input id="originCity" {...register("originCity")} />
              {errors.originCity ? <p className="text-sm text-destructive">{errors.originCity.message}</p> : undefined}
            </div>
            <div className="space-y-2">
              <Label htmlFor="desiredRegions">Desired regions</Label>
              <Input
                id="desiredRegions"
                value={desiredRegions.join(", ")}
                onChange={(event) => setValue("desiredRegions", splitList(event.target.value), { shouldDirty: true, shouldValidate: true })}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="dateStart">Start date</Label>
                <Input id="dateStart" type="date" {...register("dateWindow.start")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateEnd">End date</Label>
                <Input id="dateEnd" type="date" {...register("dateWindow.end")} />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="tripDurationDays">Trip duration</Label>
                <Input id="tripDurationDays" type="number" min={2} max={45} {...register("tripDurationDays", { valueAsNumber: true })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="partySize">Party size</Label>
                <Input id="partySize" type="number" min={1} max={12} {...register("partySize", { valueAsNumber: true })} />
              </div>
            </div>
          </div>
        </PreferenceQuestionGroup>

        <PreferenceQuestionGroup
          title="Budget and comfort"
          description="Set the practical range TravelBuddy should use when ranking ideas."
        >
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="budgetTier">Budget tier</Label>
              <Select id="budgetTier" {...register("budgetTier")}>
                <option value="value">Value</option>
                <option value="moderate">Moderate</option>
                <option value="flexible">Flexible</option>
                <option value="premium">Premium</option>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="accommodationStyle">Accommodation style</Label>
              <Select id="accommodationStyle" {...register("accommodationStyle")}>
                <option value="boutique hotels">Boutique hotels</option>
                <option value="family resorts">Family resorts</option>
                <option value="apartment stays">Apartment stays</option>
                <option value="eco lodges">Eco lodges</option>
                <option value="design hotels">Design hotels</option>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="flexibilityLevel">Flexibility</Label>
              <Select id="flexibilityLevel" {...register("flexibilityLevel")}>
                <option value="fixed dates">Fixed dates</option>
                <option value="can shift a few days">Can shift a few days</option>
                <option value="fully flexible">Fully flexible</option>
              </Select>
            </div>
          </div>
        </PreferenceQuestionGroup>

        <PreferenceQuestionGroup
          title="Travel personality"
          description="These signals drive style fit, tag overlap, pace, and climate reasoning."
        >
          <div className="space-y-5">
            <div className="space-y-2">
              <Label>Trip styles</Label>
              <div className="flex flex-wrap gap-2">
                {tripStyles.map((style) => {
                  const selected = selectedStyles.includes(style);
                  return (
                    <button
                      key={style}
                      className={cn(
                        "rounded-sm border px-3 py-2 text-sm font-medium",
                        selected ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface text-foreground"
                      )}
                      onClick={() => toggleTripStyle(style)}
                      type="button"
                    >
                      {style}
                    </button>
                  );
                })}
              </div>
              {errors.travelStyles ? <p className="text-sm text-destructive">{errors.travelStyles.message}</p> : undefined}
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2 md:col-span-3">
                <Label htmlFor="interests">Interests</Label>
                <Input
                  id="interests"
                  value={interests.join(", ")}
                  onChange={(event) => setValue("interests", splitList(event.target.value), { shouldDirty: true, shouldValidate: true })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pace">Preferred pace</Label>
                <Select id="pace" {...register("pace")}>
                  <option value="relaxed">Relaxed</option>
                  <option value="balanced">Balanced</option>
                  <option value="active">Active</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="climatePreference">Climate preference</Label>
                <Select id="climatePreference" {...register("climatePreference")}>
                  <option value="mild">Mild</option>
                  <option value="warm">Warm</option>
                  <option value="cool">Cool</option>
                  <option value="seasonal">Seasonal</option>
                  <option value="tropical">Tropical</option>
                </Select>
              </div>
            </div>
          </div>
        </PreferenceQuestionGroup>

        <PreferenceQuestionGroup
          title="Practical needs"
          description="Clear constraints help avoid beautiful suggestions that would be frustrating to book."
        >
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="accessibilityNeeds">Accessibility needs</Label>
              <Textarea id="accessibilityNeeds" placeholder="No special needs, step-light routes, stroller friendly..." {...register("accessibilityNeeds")} />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="dietaryNotes">Dietary notes</Label>
                <Textarea id="dietaryNotes" {...register("dietaryNotes")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="travelConstraints">Travel constraints</Label>
                <Textarea id="travelConstraints" {...register("travelConstraints")} />
              </div>
            </div>
          </div>
        </PreferenceQuestionGroup>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-surface p-4 shadow-card">
          <p className="text-sm text-muted-foreground">
            {lastSavedAt ? "Draft saved in this browser session." : isDirty ? "You have unsaved profile edits." : "Profile is ready to refine."}
          </p>
          <Button type="submit" variant="accent" disabled={saving}>
            {saving ? "Saving profile" : "Save profile and update matches"}
          </Button>
        </div>
      </form>
    </div>
  );
}
