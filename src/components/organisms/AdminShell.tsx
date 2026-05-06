"use client";

import type * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, Compass, LogOut } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useAuth } from "@/features/auth/auth-provider";
import { cn } from "@/lib/utils";

const adminNav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/destinations", label: "Destinations" },
  { href: "/admin/tags", label: "Tags" },
  { href: "/admin/travelers", label: "Travelers" }
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, signOut } = useAuth();

  if (session?.role !== "admin") {
    return (
      <div className="min-h-screen bg-travel-mist">
        <main className="container flex min-h-screen items-center py-10">
          <div className="w-full max-w-xl rounded-lg border bg-surface p-6 shadow-card">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
              <BarChart3 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-semibold tracking-normal">Admin access required</h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Sign in with the admin demo to manage destination tags, catalog status, traveler insights, and suggestion
              quality.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link className={buttonVariants({ variant: "accent" })} href="/sign-in">
                Sign in as admin
              </Link>
              <Link className={buttonVariants({ variant: "outline" })} href="/">
                View site
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-travel-mist">
      <header className="border-b bg-surface">
        <div className="container flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
          <Link className="flex items-center gap-2 font-semibold" href="/admin">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
              <BarChart3 className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>TravelBuddy Admin</span>
          </Link>
          <nav aria-label="Admin navigation" className="flex flex-wrap items-center gap-1 text-sm">
            {adminNav.map((item) => {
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
            <Link className={buttonVariants({ variant: "outline", size: "sm" })} href="/">
              <Compass className="h-4 w-4" aria-hidden="true" />
              View site
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                signOut();
                router.push("/");
              }}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Sign out
            </Button>
          </div>
        </div>
      </header>
      <main className="container py-8">{children}</main>
    </div>
  );
}
