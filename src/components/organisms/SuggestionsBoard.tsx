"use client";

import Link from "next/link";
import { ArrowRight, Bookmark, CalendarDays, Compass, Sparkles } from "lucide-react";
import { DestinationTagBadge, MatchScoreBadge, ProfileCompleteness } from "@/components/atoms";
import { SuggestionReasonList } from "@/components/molecules";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { SuggestionWithDestination } from "@/data/contracts/travel";
import type { TravelerProfile } from "@/schemas/travel";

export interface SuggestionsBoardProps {
  profile: TravelerProfile;
  suggestions: SuggestionWithDestination[];
  onToggleSaved: (destinationId: string) => void;
}

export function SuggestionsBoard({ profile, suggestions, onToggleSaved }: SuggestionsBoardProps) {
  const complete = profile.profileCompleteness >= 80;
  const savedCount = profile.savedDestinationIds.length;
  const topSuggestion = suggestions[0];

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-4">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Traveler dashboard</CardTitle>
            <CardDescription>
              Your saved preferences, profile readiness, and next planning step in one place.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <ProfileCompleteness value={profile.profileCompleteness} />
            <div className="grid gap-3 text-sm md:grid-cols-2">
              <div className="rounded-md bg-muted p-3">
                <div className="font-semibold">Trip style</div>
                <div className="text-muted-foreground">{profile.travelStyles.join(", ")}</div>
              </div>
              <div className="rounded-md bg-muted p-3">
                <div className="font-semibold">Budget and pace</div>
                <div className="text-muted-foreground">
                  {profile.budgetTier} · {profile.pace}
                </div>
              </div>
              <div className="rounded-md bg-muted p-3">
                <div className="font-semibold">Date window</div>
                <div className="text-muted-foreground">
                  {profile.dateWindow.start} to {profile.dateWindow.end}
                </div>
              </div>
              <div className="rounded-md bg-muted p-3">
                <div className="font-semibold">Saved ideas</div>
                <div className="text-muted-foreground">{savedCount} destinations saved locally</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="md:col-span-2">
          <CardHeader>
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-info text-info-foreground">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <CardTitle>Next recommended action</CardTitle>
            <CardDescription>
              {complete ? "Compare the top match, then inspect details before saving or editing preferences." : "Finish onboarding before TravelBuddy ranks destinations."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {complete && topSuggestion ? (
              <>
                <div className="flex flex-wrap items-center gap-3">
                  <MatchScoreBadge score={topSuggestion.matchScore} />
                  <span className="text-sm text-muted-foreground">{topSuggestion.destination.name}</span>
                </div>
                <SuggestionReasonList reasons={topSuggestion.matchReasons} />
                <Link className={buttonVariants({ variant: "accent" })} href={`/destinations/${topSuggestion.destination.id}`}>
                  Inspect top match
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </>
            ) : (
              <>
                <p className="text-sm leading-6 text-muted-foreground">
                  Profile completeness is below 80%, so suggestions stay locked until budget, dates, trip style, pace,
                  climate, accessibility, and accommodation answers are saved.
                </p>
                <Link className={buttonVariants({ variant: "accent" })} href="/profile">
                  Finish profile
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </>
            )}
          </CardContent>
        </Card>
      </section>

      {complete ? (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-normal">Ranked suggestions</h2>
              <p className="text-sm text-muted-foreground">
                Each match includes score, budget fit, season fit, trip length, and plain-language reasons.
              </p>
            </div>
            <Link className={buttonVariants({ variant: "outline" })} href="/destinations">
              Browse all destinations
            </Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {suggestions.map((suggestion) => (
              <Card key={suggestion.id} className="overflow-hidden">
                <div className="destination-visual rounded-none border-x-0 border-t-0" data-scene={suggestion.destination.imageLabel}>
                  <span className="scene-label">{suggestion.destination.name}</span>
                </div>
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <CardTitle>
                        #{suggestion.rank} {suggestion.destination.name}
                      </CardTitle>
                      <CardDescription>{suggestion.destination.region}</CardDescription>
                    </div>
                    <MatchScoreBadge score={suggestion.matchScore} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm leading-6 text-muted-foreground">{suggestion.destination.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestion.destination.tags.slice(0, 5).map((tag) => (
                      <DestinationTagBadge key={tag.id} tag={tag} />
                    ))}
                  </div>
                  <div className="grid gap-3 text-sm md:grid-cols-3">
                    <div className="rounded-md bg-muted p-3">
                      <Bookmark className="mb-2 h-4 w-4 text-primary" aria-hidden="true" />
                      {suggestion.budgetFit}
                    </div>
                    <div className="rounded-md bg-muted p-3">
                      <CalendarDays className="mb-2 h-4 w-4 text-primary" aria-hidden="true" />
                      {suggestion.seasonFit}
                    </div>
                    <div className="rounded-md bg-muted p-3">
                      <Compass className="mb-2 h-4 w-4 text-primary" aria-hidden="true" />
                      {suggestion.recommendedTripLengthDays} recommended days
                    </div>
                  </div>
                  <SuggestionReasonList reasons={suggestion.matchReasons} />
                  <div className="flex flex-wrap gap-2">
                    <button
                      className={buttonVariants({
                        variant: profile.savedDestinationIds.includes(suggestion.destination.id) ? "secondary" : "outline"
                      })}
                      onClick={() => onToggleSaved(suggestion.destination.id)}
                      type="button"
                    >
                      <Bookmark className="h-4 w-4" aria-hidden="true" />
                      {profile.savedDestinationIds.includes(suggestion.destination.id) ? "Saved locally" : "Save suggestion"}
                    </button>
                    <Link className={buttonVariants({ variant: "ghost" })} href={`/destinations/${suggestion.destination.id}`}>
                      View details
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Suggestions are waiting on profile details</CardTitle>
            <CardDescription>
              TravelBuddy needs the questionnaire before it can produce ranked, explainable recommendations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link className={buttonVariants({ variant: "accent" })} href="/profile">
              Complete travel profile
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
