import type {
  AdminUser,
  BudgetTierValue,
  ClimatePreference,
  CreateDestinationInput,
  CreateDestinationTagInput,
  Destination,
  DestinationStatus,
  DestinationTag,
  TagCategory,
  TravelSuggestion,
  TravelerProfile,
  TripStyle,
  UpdateDestinationInput,
  UpdateDestinationTagInput,
  UpdateTravelerProfileInput
} from "@/schemas/travel";

export interface DestinationFilters {
  search?: string;
  region?: string;
  budgetTier?: BudgetTierValue | "all";
  climate?: ClimatePreference | "all";
  tripStyle?: TripStyle | "all";
  tagId?: string;
  season?: string;
}

export interface AdminDestinationFilters {
  search?: string;
  status?: DestinationStatus | "all";
  region?: string;
  tagId?: string;
}

export interface TagFilters {
  search?: string;
  category?: TagCategory | "all";
  activeOnly?: boolean;
}

export interface DestinationWithTags extends Destination {
  tags: DestinationTag[];
}

export interface SuggestionWithDestination extends TravelSuggestion {
  destination: DestinationWithTags;
}

export interface CatalogHealth {
  publishedDestinations: number;
  draftDestinations: number;
  archivedDestinations: number;
  activeTags: number;
  travelerProfiles: number;
  generatedSuggestions: number;
  contentGaps: string[];
  topRequestedStyles: Array<{ style: string; count: number }>;
}

export interface TravelBuddyDataAdapter {
  getCurrentAdminUser(): Promise<AdminUser>;
  getCurrentTravelerProfile(): Promise<TravelerProfile>;
  updateTravelerProfile(input: UpdateTravelerProfileInput): Promise<TravelerProfile>;
  toggleSavedDestination(destinationId: string): Promise<TravelerProfile>;
  listTravelerProfilesForAdmin(): Promise<TravelerProfile[]>;
  listPublishedDestinations(filters?: DestinationFilters): Promise<DestinationWithTags[]>;
  getDestinationById(destinationId: string): Promise<DestinationWithTags>;
  listAdminDestinations(filters?: AdminDestinationFilters): Promise<DestinationWithTags[]>;
  createDestination(input: CreateDestinationInput): Promise<DestinationWithTags>;
  updateDestination(input: UpdateDestinationInput): Promise<DestinationWithTags>;
  publishDestination(destinationId: string): Promise<DestinationWithTags>;
  archiveDestination(destinationId: string): Promise<DestinationWithTags>;
  listTags(filters?: TagFilters): Promise<DestinationTag[]>;
  createTag(input: CreateDestinationTagInput): Promise<DestinationTag>;
  updateTag(input: UpdateDestinationTagInput): Promise<DestinationTag>;
  archiveTag(tagId: string): Promise<DestinationTag>;
  generateSuggestionsForTraveler(travelerProfileId: string): Promise<SuggestionWithDestination[]>;
  listSuggestionsForTraveler(travelerProfileId: string): Promise<SuggestionWithDestination[]>;
  listSuggestionOutcomesForAdmin(): Promise<SuggestionWithDestination[]>;
  getCatalogHealth(): Promise<CatalogHealth>;
}
