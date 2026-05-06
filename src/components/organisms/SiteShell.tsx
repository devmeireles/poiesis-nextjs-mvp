"use client";

import type * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Compass, LogOut, Map, Sparkles, UserRound } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/features/auth/auth-provider";
import { cn } from "@/lib/utils";

const siteNav = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/profile", label: "My profile" },
  { href: "/suggestions", label: "Suggestions" }
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b bg-surface/95 backdrop-blur">
        <div className="container flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
          <Link className="flex items-center gap-2 font-semibold" href="/">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>TravelBuddy</span>
          </Link>

          <nav aria-label="Site navigation" className="flex flex-wrap items-center gap-1 text-sm">
            {siteNav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  className={cn(
                    "rounded-sm px-3 py-2 text-muted-foreground hover:bg-muted hover:text-foreground",
                    active && "bg-muted text-foreground"
                  )}
                  href={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {session?.role === "admin" ? (
              <Link className={buttonVariants({ variant: "outline", size: "sm" })} href="/admin">
                Admin
              </Link>
            ) : undefined}
            {session ? (
              <>
                <Link className={buttonVariants({ variant: "accent", size: "sm" })} href="/suggestions">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  View suggestions
                </Link>
                <Button
                  aria-label="Sign out"
                  size="icon"
                  variant="ghost"
                  onClick={() => {
                    signOut();
                    router.push("/");
                  }}
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </Button>
              </>
            ) : (
              <Link className={buttonVariants({ variant: "accent", size: "sm" })} href="/sign-in">
                <UserRound className="h-4 w-4" aria-hidden="true" />
                Start planning
              </Link>
            )}
          </div>
        </div>
      </header>
      {children}
      <footer className="border-t bg-surface">
        <div className="container grid gap-6 py-8 text-sm text-muted-foreground md:grid-cols-3">
          <div>
            <div className="mb-2 flex items-center gap-2 font-semibold text-foreground">
              <Map className="h-4 w-4" aria-hidden="true" />
              TravelBuddy
            </div>
            Smart travel agency fixtures, clear match reasons, and editable content workflows.
          </div>
          <p>Traveler demo: complete a profile, compare matches, and save destinations locally.</p>
          <p>Admin demo: manage destination metadata, tags, publication status, and suggestion quality.</p>
        </div>
      </footer>
    </div>
  );
}
