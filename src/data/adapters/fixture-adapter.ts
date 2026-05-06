import {
  adminUserSchema,
  createDestinationInputSchema,
  createDestinationTagInputSchema,
  destinationSchema,
  destinationTagSchema,
  travelSuggestionSchema,
  travelerProfileSchema,
  updateDestinationInputSchema,
  updateDestinationTagInputSchema,
  updateTravelerProfileInputSchema
} from "@/schemas/travel";
import type {
  BudgetTierValue,
  Destination,
  DestinationTag,
  TravelerProfile,
  TravelSuggestion,
  TripStyle
} from "@/schemas/travel";
import type {
  AdminDestinationFilters,
  CatalogHealth,
  DestinationFilters,
  DestinationWithTags,
  SuggestionWithDestination,
  TagFilters,
  TravelBuddyDataAdapter
} from "@/data/contracts/travel";
import {
  adminUsers,
  destinationTags,
  destinations,
  travelerProfiles,
  travelSuggestions
} from "@/data/fixtures/travelbuddy-fixtures";

let tagState = destinationTags.map((tag) => destinationTagSchema.parse(tag));
let destinationState = destinations.map((destination) => destinationSchema.parse(destination));
let travelerState = travelerProfiles.map((profile) => travelerProfileSchema.parse(profile));
let suggestionState = travelSuggestions.map((suggestion) => travelSuggestionSchema.parse(suggestion));

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

function delay<T>(value: T): Promise<T> {
  return new Promise((resolve) => {
    globalThis.setTimeout(() => resolve(value), 120);
  });
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function currentIso() {
  return new Date().toISOString();
}

function monthFromDate(date: string) {
  const parsed = new Date(`${date}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime())) {
    return "";
  }
  return monthNames[parsed.getUTCMonth()];
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function tagUsageCounts() {
  const usage = new Map<string, number>();
  for (const destination of destinationState) {
    for (const tagId of destination.tagIds) {
      usage.set(tagId, (usage.get(tagId) ?? 0) + 1);
    }
  }
  return usage;
}

function tagsWithUsage() {
  const usage = tagUsageCounts();
  return tagState.map((tag) => ({
    ...tag,
    usageCount: usage.get(tag.id) ?? 0
  }));
}

function getTagsByIds(tagIds: string[]) {
  const currentTags = tagsWithUsage();
  return tagIds
    .map((tagId) => currentTags.find((tag) => tag.id === tagId))
    .filter((tag): tag is DestinationTag => Boolean(tag));
}

function withTags(destination: Destination): DestinationWithTags {
  return {
    ...destination,
    tags: getTagsByIds(destination.tagIds)
  };
}

function filterDestinations(items: DestinationWithTags[], filters?: DestinationFilters) {
  if (!filters) {
    return items;
  }

  const search = normalize(filters.search ?? "");
  return items.filter((destination) => {
    const climateFilter = filters.climate;
    const tripStyleFilter = filters.tripStyle;
    const searchable = normalize(
      [
        destination.name,
        destination.country,
        destination.region,
        destination.summary,
        ...destination.highlights.map((highlight) => highlight.title),
        ...destination.tags.map((tag) => tag.name)
      ].join(" ")
    );
    const matchesSearch = !search || searchable.includes(search);
    const matchesRegion = !filters.region || filters.region === "all" || destination.region === filters.region;
    const matchesBudget =
      !filters.budgetTier || filters.budgetTier === "all" || destination.priceTier === filters.budgetTier;
    const matchesClimate =
      !climateFilter ||
      climateFilter === "all" ||
      normalize(destination.climate).includes(climateFilter) ||
      destination.tags.some((tag) => normalize(tag.name).includes(climateFilter));
    const matchesStyle =
      !tripStyleFilter ||
      tripStyleFilter === "all" ||
      destination.tags.some((tag) => normalize(tag.name).includes(normalize(tripStyleFilter))) ||
      normalize(destination.idealTraveler).includes(normalize(tripStyleFilter));
    const matchesTag = !filters.tagId || filters.tagId === "all" || destination.tagIds.includes(filters.tagId);
    const matchesSeason =
      !filters.season ||
      filters.season === "all" ||
      destination.bestMonths.some((month) => normalize(month) === normalize(filters.season ?? ""));

    return matchesSearch && matchesRegion && matchesBudget && matchesClimate && matchesStyle && matchesTag && matchesSeason;
  });
}

function filterAdminDestinations(items: DestinationWithTags[], filters?: AdminDestinationFilters) {
  if (!filters) {
    return items;
  }

  const search = normalize(filters.search ?? "");
  return items.filter((destination) => {
    const searchable = normalize([destination.name, destination.country, destination.region, destination.summary].join(" "));
    const matchesSearch = !search || searchable.includes(search);
    const matchesStatus = !filters.status || filters.status === "all" || destination.status === filters.status;
    const matchesRegion = !filters.region || filters.region === "all" || destination.region === filters.region;
    const matchesTag = !filters.tagId || filters.tagId === "all" || destination.tagIds.includes(filters.tagId);

    return matchesSearch && matchesStatus && matchesRegion && matchesTag;
  });
}

function filterTags(items: DestinationTag[], filters?: TagFilters) {
  if (!filters) {
    return items;
  }

  const search = normalize(filters.search ?? "");
  return items.filter((tag) => {
    const matchesSearch = !search || normalize(`${tag.name} ${tag.description}`).includes(search);
    const matchesCategory = !filters.category || filters.category === "all" || tag.category === filters.category;
    const matchesActive = !filters.activeOnly || tag.active;

    return matchesSearch && matchesCategory && matchesActive;
  });
}

function budgetScore(profileBudget: BudgetTierValue, destinationBudget: BudgetTierValue) {
  if (profileBudget === destinationBudget) {
    return 18;
  }
  if (profileBudget === "flexible" && (destinationBudget === "moderate" || destinationBudget === "premium")) {
    return 12;
  }
  if (profileBudget === "moderate" && destinationBudget === "value") {
    return 10;
  }
  if (profileBudget === "premium" && destinationBudget === "flexible") {
    return 10;
  }
  return 4;
}

function climateScore(profile: TravelerProfile, destination: DestinationWithTags) {
  const climate = normalize(destination.climate);
  if (climate.includes(profile.climatePreference)) {
    return 14;
  }
  if (profile.climatePreference === "warm" && climate.includes("mediterranean")) {
    return 12;
  }
  if (profile.climatePreference === "mild" && (climate.includes("coastal") || climate.includes("mediterranean"))) {
    return 12;
  }
  if (profile.climatePreference === "seasonal" && destination.bestMonths.length <= 4) {
    return 10;
  }
  return 4;
}

function seasonScore(profile: TravelerProfile, destination: DestinationWithTags) {
  const startMonth = monthFromDate(profile.dateWindow.start);
  const endMonth = monthFromDate(profile.dateWindow.end);
  const preferred = [startMonth, endMonth].filter(Boolean).map(normalize);
  if (destination.bestMonths.some((month) => preferred.includes(normalize(month)))) {
    return 14;
  }
  return 5;
}

function styleTokens(profile: TravelerProfile) {
  return new Set([...profile.travelStyles, ...profile.interests, profile.accommodationStyle, profile.pace].map(normalize));
}

function styleScore(profile: TravelerProfile, destination: DestinationWithTags) {
  const preferred = styleTokens(profile);
  const destinationTokens = [
    ...destination.tags.map((tag) => tag.name),
    destination.summary,
    destination.description,
    destination.idealTraveler,
    destination.climate
  ].map(normalize);
  let score = 0;

  for (const token of preferred) {
    if (destinationTokens.some((destinationToken) => destinationToken.includes(token) || token.includes(destinationToken))) {
      score += 7;
    }
  }

  return Math.min(score, 28);
}

function accessibilityScore(profile: TravelerProfile, destination: DestinationWithTags) {
  if (!profile.accessibilityNeeds.trim()) {
    return destination.tags.some((tag) => tag.id === "tag-accessible-paths") ? 8 : 6;
  }
  return destination.tags.some((tag) => tag.id === "tag-accessible-paths") ? 12 : 3;
}

function partyScore(profile: TravelerProfile, destination: DestinationWithTags) {
  if (profile.partySize >= 3 && destination.tags.some((tag) => tag.id === "tag-family-friendly")) {
    return 10;
  }
  if (profile.partySize <= 2 && destination.tags.some((tag) => tag.id === "tag-romantic")) {
    return 7;
  }
  return 5;
}

function matchingTagNames(profile: TravelerProfile, destination: DestinationWithTags) {
  const preferred = styleTokens(profile);
  return destination.tags
    .map((tag) => tag.name)
    .filter((name) => {
      const normalized = normalize(name);
      return [...preferred].some((token) => normalized.includes(token) || token.includes(normalized));
    });
}

function suggestionFor(profile: TravelerProfile, destination: DestinationWithTags, rank: number): TravelSuggestion {
  const score =
    30 +
    budgetScore(profile.budgetTier, destination.priceTier) +
    climateScore(profile, destination) +
    seasonScore(profile, destination) +
    styleScore(profile, destination) +
    accessibilityScore(profile, destination) +
    partyScore(profile, destination);
  const matchScore = Math.max(46, Math.min(98, score));
  const matchedTags = matchingTagNames(profile, destination);
  const bestWindow = destination.bestMonths.slice(0, 3).join(", ");
  const startMonth = monthFromDate(profile.dateWindow.start);
  const reasons = [
    matchedTags.length > 0
      ? `${destination.name} overlaps with ${matchedTags.slice(0, 3).join(", ").toLowerCase()} in your profile.`
      : `${destination.name} gives you a practical route for your stated trip style.`,
    `${destination.priceTier} pricing is ${profile.budgetTier === destination.priceTier ? "aligned with" : "close to"} your ${profile.budgetTier} budget tier.`,
    startMonth && destination.bestMonths.includes(startMonth)
      ? `${startMonth} is inside the best travel window for this destination.`
      : `The strongest travel window is ${bestWindow}.`,
    profile.partySize >= 3 && destination.tags.some((tag) => tag.id === "tag-family-friendly")
      ? "Family-friendly logistics support your group size."
      : `The ${destination.idealTripLengthDays}-day route is close to your ${profile.tripDurationDays}-day target.`
  ];

  return travelSuggestionSchema.parse({
    id: `suggestion-${profile.id}-${destination.id}`,
    travelerProfileId: profile.id,
    destinationId: destination.id,
    rank,
    matchScore,
    matchReasons: reasons.slice(0, 4),
    budgetFit:
      profile.budgetTier === destination.priceTier
        ? `Strong fit for a ${profile.budgetTier} budget.`
        : `Manageable fit: destination is ${destination.priceTier}, profile is ${profile.budgetTier}.`,
    seasonFit: destination.bestMonths.includes(startMonth)
      ? `Best months include ${startMonth}.`
      : `Best months are ${bestWindow}.`,
    styleFit: destination.tags
      .filter((tag) => ["interest", "travel-style", "audience", "accommodation", "pace"].includes(tag.category))
      .map((tag) => tag.name)
      .slice(0, 4)
      .join(", "),
    accessibilityFit: destination.tags.some((tag) => tag.id === "tag-accessible-paths")
      ? "Step-light and adaptable route options are available."
      : "No major accessibility signal in the current destination metadata.",
    recommendedTripLengthDays: destination.idealTripLengthDays,
    generatedAt: currentIso()
  });
}

function generateRankedSuggestions(profile: TravelerProfile) {
  const ranked = destinationState
    .filter((destination) => destination.status === "published")
    .map(withTags)
    .map((destination) => ({
      destination,
      score:
        budgetScore(profile.budgetTier, destination.priceTier) +
        climateScore(profile, destination) +
        seasonScore(profile, destination) +
        styleScore(profile, destination) +
        accessibilityScore(profile, destination) +
        partyScore(profile, destination)
    }))
    .sort((first, second) => second.score - first.score)
    .slice(0, 4);

  return ranked.map(({ destination }, index) => suggestionFor(profile, destination, index + 1));
}

function ensureSuggestions(profile: TravelerProfile, requireComplete: boolean) {
  if (requireComplete && profile.profileCompleteness < 80) {
    return [];
  }

  const existing = suggestionState.filter((suggestion) => suggestion.travelerProfileId === profile.id);
  if (existing.length >= 3) {
    return existing;
  }

  const generated = generateRankedSuggestions(profile);
  suggestionState = [
    ...suggestionState.filter((suggestion) => suggestion.travelerProfileId !== profile.id),
    ...generated
  ];
  return generated;
}

function enrichSuggestions(suggestions: TravelSuggestion[]): SuggestionWithDestination[] {
  return suggestions
    .map((suggestion) => {
      const destination = destinationState.find((item) => item.id === suggestion.destinationId);
      if (!destination) {
        return undefined;
      }
      return {
        ...suggestion,
        destination: withTags(destination)
      };
    })
    .filter((suggestion): suggestion is SuggestionWithDestination => Boolean(suggestion));
}

function calculateProfileCompleteness(profile: TravelerProfile) {
  const checks = [
    profile.originCity.trim().length > 1,
    profile.desiredRegions.length >= 1,
    profile.dateWindow.start.trim().length > 0 && profile.dateWindow.end.trim().length > 0,
    profile.tripDurationDays >= 2,
    profile.partySize >= 1,
    profile.budgetTier.length > 0,
    profile.accommodationStyle.length > 0,
    profile.flexibilityLevel.length > 0,
    profile.travelStyles.length >= 3,
    profile.interests.length >= 3,
    profile.pace.length > 0,
    profile.climatePreference.length > 0,
    profile.accessibilityNeeds.trim().length > 0,
    profile.dietaryNotes.trim().length > 0,
    profile.travelConstraints.trim().length > 0
  ];
  const completed = checks.filter(Boolean).length;
  return Math.round((completed / checks.length) * 100);
}

function findTraveler(profileId: string) {
  const profile = travelerState.find((item) => item.id === profileId);
  if (!profile) {
    throw new Error(`Traveler profile ${profileId} was not found.`);
  }
  return profile;
}

function findDestination(destinationId: string) {
  const destination = destinationState.find((item) => item.id === destinationId);
  if (!destination) {
    throw new Error(`Destination ${destinationId} was not found.`);
  }
  return destination;
}

function findTag(tagId: string) {
  const tag = tagState.find((item) => item.id === tagId);
  if (!tag) {
    throw new Error(`Destination tag ${tagId} was not found.`);
  }
  return tag;
}

export const fixtureAdapter: TravelBuddyDataAdapter = {
  async getCurrentAdminUser() {
    return delay(adminUserSchema.parse(adminUsers[0]));
  },

  async getCurrentTravelerProfile() {
    return delay(travelerProfileSchema.parse(findTraveler("traveler-current")));
  },

  async updateTravelerProfile(input) {
    const parsed = updateTravelerProfileInputSchema.parse(input);
    const profile = findTraveler(parsed.id);
    const updated = travelerProfileSchema.parse({
      ...profile,
      ...parsed,
      dateWindow: parsed.dateWindow ? { ...profile.dateWindow, ...parsed.dateWindow } : profile.dateWindow,
      updatedAt: currentIso()
    });
    const profileCompleteness = calculateProfileCompleteness(updated);
    const completedProfile = travelerProfileSchema.parse({ ...updated, profileCompleteness });
    travelerState = travelerState.map((item) => (item.id === completedProfile.id ? completedProfile : item));
    if (profileCompleteness >= 80) {
      ensureSuggestions(completedProfile, false);
    }
    return delay(completedProfile);
  },

  async toggleSavedDestination(destinationId) {
    findDestination(destinationId);
    const profile = findTraveler("traveler-current");
    const savedDestinationIds = profile.savedDestinationIds.includes(destinationId)
      ? profile.savedDestinationIds.filter((id) => id !== destinationId)
      : [...profile.savedDestinationIds, destinationId];
    const updated = travelerProfileSchema.parse({
      ...profile,
      savedDestinationIds,
      updatedAt: currentIso()
    });
    travelerState = travelerState.map((item) => (item.id === updated.id ? updated : item));
    return delay(updated);
  },

  async listTravelerProfilesForAdmin() {
    return delay(travelerState.map((profile) => travelerProfileSchema.parse(profile)));
  },

  async listPublishedDestinations(filters) {
    const items = destinationState.filter((destination) => destination.status === "published").map(withTags);
    return delay(filterDestinations(items, filters));
  },

  async getDestinationById(destinationId) {
    return delay(withTags(findDestination(destinationId)));
  },

  async listAdminDestinations(filters) {
    return delay(filterAdminDestinations(destinationState.map(withTags), filters));
  },

  async createDestination(input) {
    const parsed = createDestinationInputSchema.parse(input);
    const now = currentIso();
    const destination = destinationSchema.parse({
      ...parsed,
      id: `dest-${slugify(parsed.name)}-${destinationState.length + 1}`,
      createdAt: now,
      updatedAt: now
    });
    destinationState = [destination, ...destinationState];
    return delay(withTags(destination));
  },

  async updateDestination(input) {
    const parsed = updateDestinationInputSchema.parse(input);
    const current = findDestination(parsed.id);
    const updated = destinationSchema.parse({
      ...current,
      ...parsed,
      updatedAt: currentIso()
    });
    destinationState = destinationState.map((destination) => (destination.id === updated.id ? updated : destination));
    return delay(withTags(updated));
  },

  async publishDestination(destinationId) {
    const current = findDestination(destinationId);
    const updated = destinationSchema.parse({
      ...current,
      status: "published",
      updatedAt: currentIso()
    });
    destinationState = destinationState.map((destination) => (destination.id === updated.id ? updated : destination));
    return delay(withTags(updated));
  },

  async archiveDestination(destinationId) {
    const current = findDestination(destinationId);
    const updated = destinationSchema.parse({
      ...current,
      status: "archived",
      updatedAt: currentIso()
    });
    destinationState = destinationState.map((destination) => (destination.id === updated.id ? updated : destination));
    return delay(withTags(updated));
  },

  async listTags(filters) {
    return delay(filterTags(tagsWithUsage(), filters));
  },

  async createTag(input) {
    const parsed = createDestinationTagInputSchema.parse(input);
    const tag = destinationTagSchema.parse({
      ...parsed,
      id: `tag-${slugify(parsed.name)}-${tagState.length + 1}`,
      active: true,
      usageCount: 0
    });
    tagState = [tag, ...tagState];
    return delay(tag);
  },

  async updateTag(input) {
    const parsed = updateDestinationTagInputSchema.parse(input);
    const current = findTag(parsed.id);
    const updated = destinationTagSchema.parse({
      ...current,
      ...parsed
    });
    tagState = tagState.map((tag) => (tag.id === updated.id ? updated : tag));
    return delay(tagsWithUsage().find((tag) => tag.id === updated.id) ?? updated);
  },

  async archiveTag(tagId) {
    const current = findTag(tagId);
    const updated = destinationTagSchema.parse({
      ...current,
      active: false
    });
    tagState = tagState.map((tag) => (tag.id === updated.id ? updated : tag));
    return delay(tagsWithUsage().find((tag) => tag.id === updated.id) ?? updated);
  },

  async generateSuggestionsForTraveler(travelerProfileId) {
    const profile = findTraveler(travelerProfileId);
    const suggestions = ensureSuggestions(profile, profile.id === "traveler-current");
    return delay(enrichSuggestions(suggestions).sort((first, second) => first.rank - second.rank));
  },

  async listSuggestionsForTraveler(travelerProfileId) {
    const profile = findTraveler(travelerProfileId);
    const suggestions = ensureSuggestions(profile, profile.id === "traveler-current");
    return delay(enrichSuggestions(suggestions).sort((first, second) => first.rank - second.rank));
  },

  async listSuggestionOutcomesForAdmin() {
    for (const profile of travelerState) {
      if (profile.profileCompleteness >= 70) {
        ensureSuggestions(profile, false);
      }
    }
    return delay(enrichSuggestions(suggestionState).sort((first, second) => first.travelerProfileId.localeCompare(second.travelerProfileId)));
  },

  async getCatalogHealth() {
    for (const profile of travelerState) {
      if (profile.profileCompleteness >= 70) {
        ensureSuggestions(profile, false);
      }
    }
    const publishedDestinations = destinationState.filter((destination) => destination.status === "published").length;
    const draftDestinations = destinationState.filter((destination) => destination.status === "draft").length;
    const archivedDestinations = destinationState.filter((destination) => destination.status === "archived").length;
    const activeTags = tagState.filter((tag) => tag.active).length;
    const generatedSuggestions = suggestionState.length;
    const contentGaps = destinationState
      .filter((destination) => destination.status !== "archived")
      .flatMap((destination) => {
        const gaps: string[] = [];
        if (destination.tagIds.length < 3) {
          gaps.push(`${destination.name} needs at least three reusable tags.`);
        }
        if (!destination.averageDailyBudget) {
          gaps.push(`${destination.name} is missing daily budget metadata.`);
        }
        if (destination.status === "draft") {
          gaps.push(`${destination.name} is still a draft and cannot appear in traveler suggestions.`);
        }
        return gaps;
      });
    const styleCounts = new Map<string, number>();
    for (const traveler of travelerState) {
      for (const style of traveler.travelStyles) {
        styleCounts.set(style, (styleCounts.get(style) ?? 0) + 1);
      }
    }
    const topRequestedStyles = [...styleCounts.entries()]
      .map(([style, count]) => ({ style, count }))
      .sort((first, second) => second.count - first.count)
      .slice(0, 5);
    const health: CatalogHealth = {
      publishedDestinations,
      draftDestinations,
      archivedDestinations,
      activeTags,
      travelerProfiles: travelerState.length,
      generatedSuggestions,
      contentGaps,
      topRequestedStyles
    };
    return delay(health);
  }
};
