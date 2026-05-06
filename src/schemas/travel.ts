import { z } from "zod";

export const userRoleSchema = z.enum(["traveler", "admin"]);
export const budgetTierSchema = z.enum(["value", "moderate", "flexible", "premium"]);
export const destinationStatusSchema = z.enum(["draft", "published", "archived"]);
export const tagCategorySchema = z.enum([
  "travel-style",
  "interest",
  "climate",
  "pace",
  "season",
  "accessibility",
  "audience",
  "accommodation"
]);
export const tagColorIntentSchema = z.enum(["primary", "accent", "info", "success", "warning", "secondary", "muted"]);
export const paceSchema = z.enum(["relaxed", "balanced", "active"]);
export const climatePreferenceSchema = z.enum(["mild", "warm", "cool", "seasonal", "tropical"]);
export const accommodationStyleSchema = z.enum(["boutique hotels", "family resorts", "apartment stays", "eco lodges", "design hotels"]);
export const tripStyleSchema = z.enum([
  "adventure",
  "relaxation",
  "culture",
  "food",
  "nature",
  "nightlife",
  "family",
  "romantic",
  "walkable cities",
  "easy logistics"
]);

export const dateWindowSchema = z.object({
  start: z.string().min(1),
  end: z.string().min(1)
});

export const itineraryHighlightSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  day: z.number().int().min(1),
  durationHours: z.number().min(1)
});

export const travelPreferenceSchema = z.object({
  originCity: z.string().min(2),
  desiredRegions: z.array(z.string()).min(1),
  dateWindow: dateWindowSchema,
  tripDurationDays: z.number().int().min(2).max(45),
  partySize: z.number().int().min(1).max(12),
  budgetTier: budgetTierSchema,
  travelStyles: z.array(tripStyleSchema).min(1),
  interests: z.array(z.string()).min(1),
  climatePreference: climatePreferenceSchema,
  pace: paceSchema,
  accommodationStyle: accommodationStyleSchema,
  accessibilityNeeds: z.string(),
  dietaryNotes: z.string(),
  travelConstraints: z.string(),
  flexibilityLevel: z.enum(["fixed dates", "can shift a few days", "fully flexible"])
});

export const travelerProfileSchema = travelPreferenceSchema.extend({
  id: z.string().min(1),
  name: z.string().min(1),
  email: z.string().email(),
  role: z.literal("traveler"),
  profileCompleteness: z.number().min(0).max(100),
  savedDestinationIds: z.array(z.string()),
  updatedAt: z.string().min(1)
});

export const adminUserSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  email: z.string().email(),
  role: z.literal("admin"),
  team: z.string().min(1)
});

export const destinationTagSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: tagCategorySchema,
  description: z.string().min(1),
  colorIntent: tagColorIntentSchema,
  active: z.boolean(),
  usageCount: z.number().int().min(0)
});

export const destinationSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  country: z.string().min(1),
  region: z.string().min(1),
  summary: z.string().min(1),
  description: z.string().min(1),
  priceTier: budgetTierSchema,
  climate: z.string().min(1),
  bestMonths: z.array(z.string()).min(1),
  averageDailyBudget: z.number().int().min(1),
  idealTripLengthDays: z.number().int().min(2),
  imageLabel: z.string().min(1),
  status: destinationStatusSchema,
  tagIds: z.array(z.string()),
  highlights: z.array(itineraryHighlightSchema).min(1),
  idealTraveler: z.string().min(1),
  sampleItinerary: z.array(z.string()).min(1),
  adminNotes: z.string(),
  createdAt: z.string().min(1),
  updatedAt: z.string().min(1)
});

export const travelSuggestionSchema = z.object({
  id: z.string().min(1),
  travelerProfileId: z.string().min(1),
  destinationId: z.string().min(1),
  rank: z.number().int().min(1),
  matchScore: z.number().min(0).max(100),
  matchReasons: z.array(z.string()).min(3),
  budgetFit: z.string().min(1),
  seasonFit: z.string().min(1),
  styleFit: z.string().min(1),
  accessibilityFit: z.string().min(1),
  recommendedTripLengthDays: z.number().int().min(2),
  generatedAt: z.string().min(1)
});

export const profileQuestionSchema = z.object({
  id: z.string().min(1),
  section: z.string().min(1),
  label: z.string().min(1),
  helperText: z.string().min(1),
  field: travelPreferenceSchema.keyof()
});

export const updateTravelerProfileInputSchema = travelPreferenceSchema.partial().extend({
  id: z.string().min(1)
});

export const createDestinationTagInputSchema = destinationTagSchema.pick({
  name: true,
  category: true,
  description: true,
  colorIntent: true
});

export const updateDestinationTagInputSchema = createDestinationTagInputSchema.partial().extend({
  id: z.string().min(1),
  active: z.boolean().optional()
});

export const createDestinationInputSchema = destinationSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const updateDestinationInputSchema = createDestinationInputSchema.partial().extend({
  id: z.string().min(1)
});

export type UserRole = z.infer<typeof userRoleSchema>;
export type BudgetTierValue = z.infer<typeof budgetTierSchema>;
export type DestinationStatus = z.infer<typeof destinationStatusSchema>;
export type TagCategory = z.infer<typeof tagCategorySchema>;
export type TagColorIntent = z.infer<typeof tagColorIntentSchema>;
export type Pace = z.infer<typeof paceSchema>;
export type ClimatePreference = z.infer<typeof climatePreferenceSchema>;
export type AccommodationStyle = z.infer<typeof accommodationStyleSchema>;
export type TripStyle = z.infer<typeof tripStyleSchema>;
export type DateWindow = z.infer<typeof dateWindowSchema>;
export type ItineraryHighlight = z.infer<typeof itineraryHighlightSchema>;
export type TravelPreference = z.infer<typeof travelPreferenceSchema>;
export type TravelerProfile = z.infer<typeof travelerProfileSchema>;
export type AdminUser = z.infer<typeof adminUserSchema>;
export type DestinationTag = z.infer<typeof destinationTagSchema>;
export type Destination = z.infer<typeof destinationSchema>;
export type TravelSuggestion = z.infer<typeof travelSuggestionSchema>;
export type ProfileQuestion = z.infer<typeof profileQuestionSchema>;
export type UpdateTravelerProfileInput = z.infer<typeof updateTravelerProfileInputSchema>;
export type CreateDestinationTagInput = z.infer<typeof createDestinationTagInputSchema>;
export type UpdateDestinationTagInput = z.infer<typeof updateDestinationTagInputSchema>;
export type CreateDestinationInput = z.infer<typeof createDestinationInputSchema>;
export type UpdateDestinationInput = z.infer<typeof updateDestinationInputSchema>;
