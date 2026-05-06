"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPinned, Sparkles } from "lucide-react";
import { MatchScoreBadge } from "@/components/atoms";
import { DestinationCard } from "@/components/molecules";
import { SiteShell } from "@/components/organisms";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { usePublishedDestinations, useCurrentTravelerProfile } from "@/data/hooks";
import { useAuth } from "@/features/auth/auth-provider";

export function SiteHomeScreen() {
  const { session } = useAuth();
  const destinationsQuery = usePublishedDestinations();
  const profileQuery = useCurrentTravelerProfile();
  const featuredDestinations = destinationsQuery.data?.slice(0, 3) ?? [];
  const profile = profileQuery.data;
  const travelerCtaHref =
    session?.role === "traveler" && (profile?.profileCompleteness ?? 0) >= 80 ? "/suggestions" : "/profile";

  return (
    <SiteShell>
      <main>
        <section className="bg-travel-mist">
          <div className="container grid gap-10 py-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-7">
              <div className="inline-flex items-center gap-2 rounded-sm bg-surface px-3 py-2 text-sm font-semibold text-primary shadow-card">
                <MapPinned className="h-4 w-4" aria-hidden="true" />
                Smart travel agency planning
              </div>
              <div className="space-y-5">
                <h1 className="max-w-3xl text-5xl font-semibold tracking-normal text-travel-ink md:text-7xl">
                  TravelBuddy
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                  Describe your budget, timing, pace, interests, and comfort needs. TravelBuddy turns that profile into
                  curated destination suggestions with clear reasons you can trust.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link className={buttonVariants({ variant: "accent", size: "lg" })} href={session ? travelerCtaHref : "/sign-in"}>
                  {session ? "Continue planning" : "Start planning"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link className={buttonVariants({ variant: "outline", size: "lg" })} href="/destinations">
                  Explore destinations
                </Link>
              </div>
              <div className="grid gap-3 text-sm md:grid-cols-3">
                <div className="rounded-md bg-surface p-3 shadow-card">
                  <div className="font-semibold">Profile-first</div>
                  <p className="text-muted-foreground">Budget, dates, interests, climate, pace, and practical needs.</p>
                </div>
                <div className="rounded-md bg-surface p-3 shadow-card">
                  <div className="font-semibold">Explainable</div>
                  <p className="text-muted-foreground">Every suggestion shows score, fit, and match reasons.</p>
                </div>
                <div className="rounded-md bg-surface p-3 shadow-card">
                  <div className="font-semibold">Agency-ready</div>
                  <p className="text-muted-foreground">Admins keep destination content and tags in one console.</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="destination-visual min-h-96" data-scene="sicily" aria-label="Illustrated Sicily coastline destination">
                <span className="scene-label">Sicily Food Coast</span>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                <div className="rounded-md bg-surface p-3 shadow-card">
                  <MatchScoreBadge score={94} />
                </div>
                <div className="rounded-md bg-surface p-3 text-sm shadow-card">
                  <div className="font-semibold">Best window</div>
                  <div className="text-muted-foreground">September and October</div>
                </div>
                <div className="rounded-md bg-surface p-3 text-sm shadow-card">
                  <div className="font-semibold">Budget fit</div>
                  <div className="text-muted-foreground">Moderate daily spend</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container py-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-3xl font-semibold tracking-normal">Featured destination ideas</h2>
              <p className="text-muted-foreground">A preview of the metadata TravelBuddy uses for matching.</p>
            </div>
            <Link className={buttonVariants({ variant: "outline" })} href="/destinations">
              Browse catalog
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {featuredDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </section>

        <section className="bg-surface-strong">
          <div className="container grid gap-5 py-12 md:grid-cols-3">
            {[
              {
                title: "Answer the trip profile",
                description: "Tell TravelBuddy the style, budget, dates, party size, interests, climate, pace, and comfort needs."
              },
              {
                title: "Review ranked suggestions",
                description: "See match score, budget fit, season fit, trip length, tags, and at least three clear reasons."
              },
              {
                title: "Compare destination details",
                description: "Open highlights, sample itinerary, ideal traveler fit, estimated daily cost, and recommendation metadata."
              }
            ].map((step) => (
              <Card key={step.title}>
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <CardTitle>{step.title}</CardTitle>
                  <CardDescription>{step.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Sparkles className="h-5 w-5 text-info" aria-hidden="true" />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
