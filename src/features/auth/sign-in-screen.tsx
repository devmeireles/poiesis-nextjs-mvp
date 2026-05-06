"use client";

import { useRouter } from "next/navigation";
import { Compass, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/features/auth/auth-provider";
import type { UserRole } from "@/schemas/travel";

export function SignInScreen() {
  const router = useRouter();
  const { signIn } = useAuth();

  function handleSignIn(role: UserRole) {
    signIn(role);
    router.push(role === "admin" ? "/admin" : "/profile");
  }

  return (
    <main className="min-h-screen bg-travel-mist">
      <div className="container flex min-h-screen items-center py-12">
        <div className="grid w-full gap-8 lg:grid-cols-2 lg:items-center">
          <section className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-sm bg-surface px-3 py-2 text-sm font-semibold text-primary shadow-card">
              <Compass className="h-4 w-4" aria-hidden="true" />
              TravelBuddy demo access
            </div>
            <div className="space-y-4">
              <h1 className="max-w-2xl text-4xl font-semibold tracking-normal text-travel-ink md:text-6xl">
                Choose a role and start planning with realistic travel data.
              </h1>
              <p className="max-w-xl text-base leading-7 text-muted-foreground">
                Traveler mode opens an incomplete profile so the onboarding flow comes first. Admin mode opens the
                destination, tag, and traveler insight console.
              </p>
            </div>
            <div className="destination-visual" data-scene="lisbon" aria-label="Illustrated Lisbon travel scene">
              <span className="scene-label">Lisbon, Portugal</span>
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <CardTitle>Traveler demo</CardTitle>
                <CardDescription>
                  Complete Avery's profile, unlock ranked suggestions, browse destinations, and save ideas locally.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="accent" onClick={() => handleSignIn("traveler")}>
                  Continue as traveler
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <CardTitle>Admin demo</CardTitle>
                <CardDescription>
                  Review catalog health, manage tags, publish destinations, and inspect traveler match outcomes.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full" variant="secondary" onClick={() => handleSignIn("admin")}>
                  Open admin console
                </Button>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </main>
  );
}
