# TravelBuddy

TravelBuddy is a generated Next.js MVP for a smart travel agency platform. Travelers can sign in with mocked auth, complete a preference profile, unlock ranked destination suggestions, browse a destination catalog, and inspect destination detail. Admins get a separate operational console for catalog health, tags, destinations, traveler profiles, and suggestion outcomes.

## Setup

```bash
yarn install
yarn dev
```

Open `http://localhost:3000`.

## Demo Flows

Traveler:

1. Open `/sign-in`.
2. Choose **Traveler demo**.
3. Complete `/profile`; the demo traveler starts below the suggestion threshold.
4. After saving enough preference details, review `/suggestions`.
5. Browse `/destinations`, filter the catalog, open a destination detail page, and save ideas locally.

Admin:

1. Open `/sign-in`.
2. Choose **Admin demo**.
3. Use `/admin` for health metrics, content gaps, traveler activity, and suggestion quality.
4. Use `/admin/tags` to create, edit, group, search, and archive tags.
5. Use `/admin/destinations` to create, edit, publish, archive, and tag destinations.
6. Use `/admin/travelers` to review profiles and generated suggestions in a read-only MVP view.

## Architecture Notes

- App Router lives in `src/app`.
- Reusable UI follows `src/components/ui`, `src/components/atoms`, `src/components/molecules`, and `src/components/organisms`.
- Product workflows live in `src/features`.
- Zod schemas for travelers, preferences, destinations, tags, suggestions, admins, itinerary highlights, and profile questions live in `src/schemas/travel.ts`.
- Typed operation contracts live in `src/data/contracts/travel.ts`.
- Fixtures and the service-layer adapter live under `src/data/fixtures` and `src/data/adapters`.
- Client data delivery uses TanStack Query hooks from `src/data/hooks.ts`.
- Zustand is limited to the multi-section profile draft workspace.
- MSW handlers are generated under `src/data/msw` and can be enabled with `NEXT_PUBLIC_ENABLE_MSW=true`.

## Selected Recipes

- `base-next`
- `tailwind`
- `shadcn`
- `schemas-zod`
- `readme`
- `testing-vitest`
- `data-access`
- `auth`

## Commands

```bash
yarn dev
yarn typecheck
yarn test
yarn build
```

Storybook is disabled for this generated app, so no stories or Storybook config are included.
