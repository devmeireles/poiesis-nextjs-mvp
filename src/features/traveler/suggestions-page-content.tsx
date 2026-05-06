"use client";

import Link from "next/link";
import { SiteShell, SuggestionsBoard } from "@/components/organisms";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCurrentTravelerProfile, useSuggestionsForTraveler, useToggleSavedDestination } from "@/data/hooks";
import { useAuth } from "@/features/auth/auth-provider";

export function SuggestionsPageContent() {
  const { session } = useAuth();
  const profileQuery = useCurrentTravelerProfile();
  const profileId = profileQuery.data?.id ?? "";
  const suggestionsQuery = useSuggestionsForTraveler(profileId);
  const toggleSaved = useToggleSavedDestination();

  if (session?.role !== "traveler") {
    return (
      <SiteShell>
        <main className="container py-10">
          <Card>
            <CardHeader>
              <CardTitle>Traveler access required</CardTitle>
              <CardDescription>Mocked traveler access keeps personalized matches scoped to the demo session.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link className={buttonVariants({ variant: "accent" })} href="/sign-in">
                Sign in as traveler
              </Link>
            </CardContent>
          </Card>
        </main>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <main className="container space-y-6 py-8">
        <div>
          <p className="text-sm font-semibold text-info">Personalized recommendations</p>
          <h1 className="text-3xl font-semibold tracking-normal md:text-4xl">Your ranked travel suggestions</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Matches combine travel style, budget, season, party size, accessibility signals, and destination tags.
          </p>
        </div>
        {profileQuery.data ? (
          <SuggestionsBoard
            profile={profileQuery.data}
            suggestions={suggestionsQuery.data ?? []}
            onToggleSaved={(destinationId) => toggleSaved.mutate(destinationId)}
          />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Loading suggestions</CardTitle>
              <CardDescription>Preparing the traveler profile and recommendation cache.</CardDescription>
            </CardHeader>
          </Card>
        )}
      </main>
    </SiteShell>
  );
}
