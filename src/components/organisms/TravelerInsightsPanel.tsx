"use client";

import * as React from "react";
import { AlertTriangle, UsersRound } from "lucide-react";
import { MatchScoreBadge, ProfileCompleteness } from "@/components/atoms";
import { SuggestionReasonList } from "@/components/molecules";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { SuggestionWithDestination } from "@/data/contracts/travel";
import type { TravelerProfile } from "@/schemas/travel";

export interface TravelerInsightsPanelProps {
  profiles: TravelerProfile[];
  outcomes: SuggestionWithDestination[];
}

export function TravelerInsightsPanel({ profiles, outcomes }: TravelerInsightsPanelProps) {
  const [selectedProfileId, setSelectedProfileId] = React.useState(profiles[0]?.id ?? "");
  const selectedProfile = profiles.find((profile) => profile.id === selectedProfileId) ?? profiles[0];
  const selectedOutcomes = selectedProfile
    ? outcomes.filter((outcome) => outcome.travelerProfileId === selectedProfile.id).sort((first, second) => first.rank - second.rank)
    : [];
  const weakCoverage = selectedProfile
    ? selectedProfile.profileCompleteness < 80 || selectedOutcomes.length < 3
    : false;

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card>
        <CardHeader>
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
            <UsersRound className="h-5 w-5" aria-hidden="true" />
          </div>
          <CardTitle>Traveler profiles</CardTitle>
          <CardDescription>Read-only MVP view of traveler preferences and match outcomes.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          {profiles.map((profile) => (
            <button
              key={profile.id}
              className={cn(
                "rounded-md border p-3 text-left hover:bg-muted",
                selectedProfile?.id === profile.id ? "border-primary bg-muted" : "bg-surface"
              )}
              type="button"
              onClick={() => setSelectedProfileId(profile.id)}
            >
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="font-semibold">{profile.name}</span>
                <Badge variant={profile.profileCompleteness >= 80 ? "success" : "warning"}>{profile.profileCompleteness}%</Badge>
              </div>
              <div className="text-sm text-muted-foreground">
                {profile.budgetTier} · party of {profile.partySize} · {profile.dateWindow.start}
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {profile.interests.slice(0, 3).map((interest) => (
                  <Badge key={interest} variant="outline">
                    {interest}
                  </Badge>
                ))}
              </div>
            </button>
          ))}
        </CardContent>
      </Card>

      {selectedProfile ? (
        <div className="space-y-5 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>{selectedProfile.name}</CardTitle>
              <CardDescription>
                {selectedProfile.originCity} origin · {selectedProfile.tripDurationDays} days · {selectedProfile.accommodationStyle}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <ProfileCompleteness value={selectedProfile.profileCompleteness} />
              <div className="grid gap-3 text-sm md:grid-cols-3">
                <div className="rounded-md bg-muted p-3">
                  <div className="font-semibold">Budget</div>
                  <div className="text-muted-foreground">{selectedProfile.budgetTier}</div>
                </div>
                <div className="rounded-md bg-muted p-3">
                  <div className="font-semibold">Pace and climate</div>
                  <div className="text-muted-foreground">
                    {selectedProfile.pace} · {selectedProfile.climatePreference}
                  </div>
                </div>
                <div className="rounded-md bg-muted p-3">
                  <div className="font-semibold">Styles</div>
                  <div className="text-muted-foreground">{selectedProfile.travelStyles.join(", ")}</div>
                </div>
              </div>
              {weakCoverage ? (
                <div className="flex gap-3 rounded-md border border-warning/30 bg-warning/10 p-3 text-sm text-muted-foreground">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-warning" aria-hidden="true" />
                  Recommendation coverage is weak because this traveler is incomplete or has fewer than three generated
                  suggestions.
                </div>
              ) : undefined}
            </CardContent>
          </Card>

          <div className="grid gap-4 xl:grid-cols-2">
            {selectedOutcomes.map((outcome) => (
              <Card key={outcome.id}>
                <CardHeader>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <CardTitle>{outcome.destination.name}</CardTitle>
                      <CardDescription>
                        Rank {outcome.rank} · {outcome.destination.region}
                      </CardDescription>
                    </div>
                    <MatchScoreBadge score={outcome.matchScore} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <SuggestionReasonList reasons={outcome.matchReasons} />
                  <div className="grid gap-2 text-sm text-muted-foreground">
                    <div>{outcome.budgetFit}</div>
                    <div>{outcome.seasonFit}</div>
                    <div>{outcome.accessibilityFit}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No traveler profiles</CardTitle>
            <CardDescription>Fixture data has not returned any traveler records.</CardDescription>
          </CardHeader>
        </Card>
      )}
    </div>
  );
}
