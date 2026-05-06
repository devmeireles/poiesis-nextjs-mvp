"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { TravelerOnboardingFlow, SiteShell } from "@/components/organisms";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useCurrentTravelerProfile, useUpdateTravelerProfile } from "@/data/hooks";
import { useAuth } from "@/features/auth/auth-provider";
import type { TravelPreference } from "@/schemas/travel";

export function ProfilePageContent() {
  const router = useRouter();
  const { session } = useAuth();
  const profileQuery = useCurrentTravelerProfile();
  const updateProfile = useUpdateTravelerProfile();

  if (session?.role !== "traveler") {
    return (
      <SiteShell>
        <main className="container py-10">
          <Card>
            <CardHeader>
              <CardTitle>Traveler access required</CardTitle>
              <CardDescription>Traveler onboarding is tied to the mocked traveler demo session.</CardDescription>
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
          <p className="text-sm font-semibold text-primary">Traveler onboarding</p>
          <h1 className="text-3xl font-semibold tracking-normal md:text-4xl">Build your travel profile</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Preference answers unlock ranked destination matches and stay editable after first completion.
          </p>
        </div>
        {profileQuery.data ? (
          <TravelerOnboardingFlow
            profile={profileQuery.data}
            saving={updateProfile.isPending}
            onSubmit={async (input: TravelPreference) => {
              const profile = await updateProfile.mutateAsync({ id: profileQuery.data.id, ...input });
              if (profile.profileCompleteness >= 80) {
                router.push("/suggestions");
              }
            }}
          />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Loading profile</CardTitle>
              <CardDescription>Fetching the fixture-backed traveler profile.</CardDescription>
            </CardHeader>
          </Card>
        )}
      </main>
    </SiteShell>
  );
}
