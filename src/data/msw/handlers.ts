import { http, HttpResponse } from "msw";
import { dataClient } from "@/data/client";

export const handlers = [
  http.get("/api/travelbuddy/traveler/current", async () => {
    const profile = await dataClient.getCurrentTravelerProfile();
    return HttpResponse.json(profile);
  }),
  http.get("/api/travelbuddy/destinations", async ({ request }) => {
    const url = new URL(request.url);
    const destinations = await dataClient.listPublishedDestinations({
      search: url.searchParams.get("search") ?? undefined,
      region: url.searchParams.get("region") ?? undefined,
      tagId: url.searchParams.get("tagId") ?? undefined,
      season: url.searchParams.get("season") ?? undefined
    });
    return HttpResponse.json(destinations);
  }),
  http.get("/api/travelbuddy/tags", async () => {
    const tags = await dataClient.listTags();
    return HttpResponse.json(tags);
  }),
  http.get("/api/travelbuddy/admin/health", async () => {
    const health = await dataClient.getCatalogHealth();
    return HttpResponse.json(health);
  })
];
