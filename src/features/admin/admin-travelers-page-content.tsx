"use client";

import { AdminShell, TravelerInsightsPanel } from "@/components/organisms";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useSuggestionOutcomesForAdmin, useTravelerProfilesForAdmin } from "@/data/hooks";

export function AdminTravelersPageContent() {
  const profilesQuery = useTravelerProfilesForAdmin();
  const outcomesQuery = useSuggestionOutcomesForAdmin();

  return (
    <AdminShell>
      <div className="space-y-6">
        <div>
          <p className="text-sm font-semibold text-secondary">Traveler insight review</p>
          <h1 className="text-3xl font-semibold tracking-normal md:text-4xl">Admin traveler insights</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Review profile completeness, preference patterns, generated suggestions, match reasons, and weak coverage.
          </p>
        </div>
        {profilesQuery.data && outcomesQuery.data ? (
          <TravelerInsightsPanel profiles={profilesQuery.data} outcomes={outcomesQuery.data} />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Loading traveler insights</CardTitle>
              <CardDescription>Preparing read-only profiles and suggestion outcomes.</CardDescription>
            </CardHeader>
          </Card>
        )}
      </div>
    </AdminShell>
  );
}
