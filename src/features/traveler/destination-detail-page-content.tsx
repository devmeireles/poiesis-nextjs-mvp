"use client";

import Link from "next/link";
import { ArrowLeft, Bookmark, CalendarDays, Clock, MapPinned, Route } from "lucide-react";
import { BudgetTier, DestinationTagBadge, MatchScoreBadge, SeasonPill } from "@/components/atoms";
import { SuggestionReasonList } from "@/components/molecules";
import { SiteShell } from "@/components/organisms";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCurrentTravelerProfile, useDestination, useSuggestionsForTraveler, useToggleSavedDestination } from "@/data/hooks";

export function DestinationDetailPageContent({ destinationId }: { destinationId: string }) {
  const destinationQuery = useDestination(destinationId);
  const profileQuery = useCurrentTravelerProfile();
  const suggestionsQuery = useSuggestionsForTraveler(profileQuery.data?.id ?? "");
  const toggleSaved = useToggleSavedDestination();
  const destination = destinationQuery.data;
  const suggestion = suggestionsQuery.data?.find((item) => item.destination.id === destinationId);
  const saved = profileQuery.data?.savedDestinationIds.includes(destinationId) ?? false;

  return (
    <SiteShell>
      <main className="container space-y-6 py-8">
        <Link className={buttonVariants({ variant: "ghost" })} href="/destinations">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to explorer
        </Link>
        {destination ? (
          <>
            <section className="grid gap-6 lg:grid-cols-2 lg:items-start">
              <div className="space-y-5">
                <div>
                  <p className="text-sm font-semibold text-primary">
                    {destination.region} · {destination.country}
                  </p>
                  <h1 className="mt-2 text-4xl font-semibold tracking-normal md:text-5xl">{destination.name}</h1>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">{destination.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {destination.tags.map((tag) => (
                    <DestinationTagBadge key={tag.id} tag={tag} />
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <BudgetTier value={destination.priceTier} dailyBudget={destination.averageDailyBudget} />
                  <SeasonPill months={destination.bestMonths} />
                  <button
                    className={buttonVariants({ variant: saved ? "secondary" : "outline" })}
                    type="button"
                    onClick={() => toggleSaved.mutate(destination.id)}
                  >
                    <Bookmark className="h-4 w-4" aria-hidden="true" />
                    {saved ? "Saved locally" : "Save destination"}
                  </button>
                </div>
              </div>
              <div className="destination-visual min-h-96" data-scene={destination.imageLabel} aria-label={`${destination.name} destination scene`}>
                <span className="scene-label">{destination.name}</span>
              </div>
            </section>

            <section className="grid gap-5 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <MapPinned className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle>Ideal traveler fit</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-6 text-muted-foreground">{destination.idealTraveler}</CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-info text-info-foreground">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle>Estimated cost and length</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-6 text-muted-foreground">
                  ${destination.averageDailyBudget} per traveler per day · {destination.idealTripLengthDays} ideal days.
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                    <CalendarDays className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle>Recommendation metadata</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
                  {suggestion ? (
                    <>
                      <MatchScoreBadge score={suggestion.matchScore} />
                      <div>{suggestion.budgetFit}</div>
                      <div>{suggestion.seasonFit}</div>
                      <div>{suggestion.styleFit}</div>
                    </>
                  ) : (
                    <div>Complete the traveler profile to see personalized score, budget fit, season fit, and style fit.</div>
                  )}
                </CardContent>
              </Card>
            </section>

            <section className="grid gap-5 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Itinerary highlights</CardTitle>
                  <CardDescription>Admin-managed highlight records used in destination detail and search.</CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3">
                  {destination.highlights.map((highlight) => (
                    <div key={highlight.id} className="rounded-md bg-muted p-3">
                      <div className="font-semibold">{highlight.title}</div>
                      <p className="text-sm leading-6 text-muted-foreground">{highlight.description}</p>
                      <div className="mt-2 text-xs font-medium text-muted-foreground">
                        Day {highlight.day} · {highlight.durationHours} hours
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Sample itinerary</CardTitle>
                  <CardDescription>A practical first-pass route, not live booking inventory.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-3">
                    {destination.sampleItinerary.map((item, index) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-primary text-xs font-semibold text-primary-foreground">
                          {index + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            </section>

            {suggestion ? (
              <Card>
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-info text-info-foreground">
                    <Route className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle>Why this destination matches</CardTitle>
                  <CardDescription>Plain-language reasons from the deterministic suggestion service.</CardDescription>
                </CardHeader>
                <CardContent>
                  <SuggestionReasonList reasons={suggestion.matchReasons} />
                </CardContent>
              </Card>
            ) : undefined}
          </>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Loading destination</CardTitle>
              <CardDescription>Fetching destination detail and matching metadata.</CardDescription>
            </CardHeader>
          </Card>
        )}
      </main>
    </SiteShell>
  );
}
