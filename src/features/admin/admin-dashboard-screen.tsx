"use client";

import Link from "next/link";
import { ArrowRight, CircleAlert, MapPinned, Sparkles, Tags, UsersRound } from "lucide-react";
import { AdminShell } from "@/components/organisms";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCatalogHealth, useSuggestionOutcomesForAdmin, useTravelerProfilesForAdmin } from "@/data/hooks";

export function AdminDashboardScreen() {
  const healthQuery = useCatalogHealth();
  const profilesQuery = useTravelerProfilesForAdmin();
  const outcomesQuery = useSuggestionOutcomesForAdmin();
  const health = healthQuery.data;

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-secondary">Operational overview</p>
            <h1 className="text-3xl font-semibold tracking-normal md:text-4xl">TravelBuddy admin dashboard</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Catalog health, traveler activity, content gaps, and suggestion quality signals for the agency team.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link className={buttonVariants({ variant: "accent" })} href="/admin/destinations">
              Create destination
            </Link>
            <Link className={buttonVariants({ variant: "outline" })} href="/admin/tags">
              Create tag
            </Link>
          </div>
        </div>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {[
            { label: "Published", value: health?.publishedDestinations ?? 0, icon: MapPinned },
            { label: "Drafts", value: health?.draftDestinations ?? 0, icon: CircleAlert },
            { label: "Active tags", value: health?.activeTags ?? 0, icon: Tags },
            { label: "Travelers", value: health?.travelerProfiles ?? 0, icon: UsersRound },
            { label: "Suggestions", value: health?.generatedSuggestions ?? 0, icon: Sparkles }
          ].map((metric) => {
            const Icon = metric.icon;
            return (
              <Card key={metric.label}>
                <CardHeader className="pb-3">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  <CardDescription>{metric.label}</CardDescription>
                  <CardTitle className="text-3xl">{metric.value}</CardTitle>
                </CardHeader>
              </Card>
            );
          })}
        </section>

        <section className="grid gap-5 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Content gaps</CardTitle>
              <CardDescription>Issues that can weaken destination coverage or suggestion quality.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {(health?.contentGaps.length ?? 0) > 0 ? (
                health?.contentGaps.map((gap) => (
                  <div key={gap} className="flex gap-2 rounded-md bg-warning/10 p-3 text-sm text-muted-foreground">
                    <CircleAlert className="h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
                    {gap}
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No catalog gaps in the current fixture set.</p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Top requested styles</CardTitle>
              <CardDescription>Preference patterns seen in traveler profiles.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {health?.topRequestedStyles.map((style) => (
                <div key={style.style} className="flex items-center justify-between rounded-md bg-muted p-3 text-sm">
                  <span className="font-medium">{style.style}</span>
                  <Badge variant="info">{style.count}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recent traveler profiles</CardTitle>
              <CardDescription>Completeness, budget, and the next review point.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {profilesQuery.data?.slice(0, 3).map((profile) => (
                <div key={profile.id} className="rounded-md bg-muted p-3 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold">{profile.name}</span>
                    <Badge variant={profile.profileCompleteness >= 80 ? "success" : "warning"}>{profile.profileCompleteness}%</Badge>
                  </div>
                  <div className="mt-1 text-muted-foreground">
                    {profile.budgetTier} · {profile.partySize} travelers · {profile.travelStyles.slice(0, 2).join(", ")}
                  </div>
                </div>
              ))}
              <Link className={buttonVariants({ variant: "ghost" })} href="/admin/travelers">
                Review traveler insights
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </CardContent>
          </Card>
        </section>

        <Card>
          <CardHeader>
            <CardTitle>Suggestion quality signal</CardTitle>
            <CardDescription>
              The admin panel can see which destinations and tags influenced generated suggestions.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-3">
            {outcomesQuery.data?.slice(0, 6).map((outcome) => (
              <div key={outcome.id} className="rounded-md border bg-surface p-3 text-sm">
                <div className="font-semibold">{outcome.destination.name}</div>
                <div className="text-muted-foreground">
                  {outcome.matchScore}% match · rank {outcome.rank}
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {outcome.destination.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag.id} variant="outline">
                      {tag.name}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AdminShell>
  );
}
