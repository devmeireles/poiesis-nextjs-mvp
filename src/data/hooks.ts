"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { dataClient } from "@/data/client";
import type {
  AdminDestinationFilters,
  DestinationFilters,
  TagFilters
} from "@/data/contracts/travel";
import type {
  CreateDestinationInput,
  CreateDestinationTagInput,
  UpdateDestinationInput,
  UpdateDestinationTagInput,
  UpdateTravelerProfileInput
} from "@/schemas/travel";

export const travelBuddyQueryKeys = {
  adminUser: ["admin-user"] as const,
  currentTraveler: ["traveler-profile", "current"] as const,
  travelerProfiles: ["traveler-profiles"] as const,
  publishedDestinations: (filters?: DestinationFilters) => ["destinations", "published", filters ?? {}] as const,
  adminDestinations: (filters?: AdminDestinationFilters) => ["destinations", "admin", filters ?? {}] as const,
  destination: (destinationId: string) => ["destination", destinationId] as const,
  tags: (filters?: TagFilters) => ["tags", filters ?? {}] as const,
  suggestions: (travelerProfileId: string) => ["suggestions", travelerProfileId] as const,
  suggestionOutcomes: ["suggestion-outcomes"] as const,
  catalogHealth: ["catalog-health"] as const
};

export function useCurrentAdminUser() {
  return useQuery({
    queryKey: travelBuddyQueryKeys.adminUser,
    queryFn: () => dataClient.getCurrentAdminUser()
  });
}

export function useCurrentTravelerProfile() {
  return useQuery({
    queryKey: travelBuddyQueryKeys.currentTraveler,
    queryFn: () => dataClient.getCurrentTravelerProfile()
  });
}

export function useUpdateTravelerProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdateTravelerProfileInput) => dataClient.updateTravelerProfile(input),
    onSuccess: (profile) => {
      queryClient.setQueryData(travelBuddyQueryKeys.currentTraveler, profile);
      void queryClient.invalidateQueries({ queryKey: travelBuddyQueryKeys.suggestions(profile.id) });
      void queryClient.invalidateQueries({ queryKey: travelBuddyQueryKeys.travelerProfiles });
      void queryClient.invalidateQueries({ queryKey: travelBuddyQueryKeys.catalogHealth });
    }
  });
}

export function useToggleSavedDestination() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (destinationId: string) => dataClient.toggleSavedDestination(destinationId),
    onSuccess: (profile) => {
      queryClient.setQueryData(travelBuddyQueryKeys.currentTraveler, profile);
    }
  });
}

export function useTravelerProfilesForAdmin() {
  return useQuery({
    queryKey: travelBuddyQueryKeys.travelerProfiles,
    queryFn: () => dataClient.listTravelerProfilesForAdmin()
  });
}

export function usePublishedDestinations(filters?: DestinationFilters) {
  return useQuery({
    queryKey: travelBuddyQueryKeys.publishedDestinations(filters),
    queryFn: () => dataClient.listPublishedDestinations(filters)
  });
}

export function useDestination(destinationId: string) {
  return useQuery({
    queryKey: travelBuddyQueryKeys.destination(destinationId),
    queryFn: () => dataClient.getDestinationById(destinationId)
  });
}

export function useAdminDestinations(filters?: AdminDestinationFilters) {
  return useQuery({
    queryKey: travelBuddyQueryKeys.adminDestinations(filters),
    queryFn: () => dataClient.listAdminDestinations(filters)
  });
}

export function useCreateDestination() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateDestinationInput) => dataClient.createDestination(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["destinations"] });
      void queryClient.invalidateQueries({ queryKey: travelBuddyQueryKeys.catalogHealth });
      void queryClient.invalidateQueries({ queryKey: ["tags"] });
    }
  });
}

export function useUpdateDestination() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdateDestinationInput) => dataClient.updateDestination(input),
    onSuccess: (destination) => {
      queryClient.setQueryData(travelBuddyQueryKeys.destination(destination.id), destination);
      void queryClient.invalidateQueries({ queryKey: ["destinations"] });
      void queryClient.invalidateQueries({ queryKey: travelBuddyQueryKeys.catalogHealth });
      void queryClient.invalidateQueries({ queryKey: ["suggestions"] });
      void queryClient.invalidateQueries({ queryKey: ["tags"] });
    }
  });
}

export function usePublishDestination() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (destinationId: string) => dataClient.publishDestination(destinationId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["destinations"] });
      void queryClient.invalidateQueries({ queryKey: travelBuddyQueryKeys.catalogHealth });
      void queryClient.invalidateQueries({ queryKey: ["suggestions"] });
    }
  });
}

export function useArchiveDestination() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (destinationId: string) => dataClient.archiveDestination(destinationId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["destinations"] });
      void queryClient.invalidateQueries({ queryKey: travelBuddyQueryKeys.catalogHealth });
      void queryClient.invalidateQueries({ queryKey: ["suggestions"] });
    }
  });
}

export function useDestinationTags(filters?: TagFilters) {
  return useQuery({
    queryKey: travelBuddyQueryKeys.tags(filters),
    queryFn: () => dataClient.listTags(filters)
  });
}

export function useCreateTag() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateDestinationTagInput) => dataClient.createTag(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["tags"] });
      void queryClient.invalidateQueries({ queryKey: travelBuddyQueryKeys.catalogHealth });
    }
  });
}

export function useUpdateTag() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UpdateDestinationTagInput) => dataClient.updateTag(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["tags"] });
      void queryClient.invalidateQueries({ queryKey: ["destinations"] });
    }
  });
}

export function useArchiveTag() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (tagId: string) => dataClient.archiveTag(tagId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["tags"] });
      void queryClient.invalidateQueries({ queryKey: ["destinations"] });
    }
  });
}

export function useSuggestionsForTraveler(travelerProfileId: string) {
  return useQuery({
    queryKey: travelBuddyQueryKeys.suggestions(travelerProfileId),
    queryFn: () => dataClient.listSuggestionsForTraveler(travelerProfileId),
    enabled: Boolean(travelerProfileId)
  });
}

export function useGenerateSuggestions() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (travelerProfileId: string) => dataClient.generateSuggestionsForTraveler(travelerProfileId),
    onSuccess: (_, travelerProfileId) => {
      void queryClient.invalidateQueries({ queryKey: travelBuddyQueryKeys.suggestions(travelerProfileId) });
      void queryClient.invalidateQueries({ queryKey: travelBuddyQueryKeys.suggestionOutcomes });
      void queryClient.invalidateQueries({ queryKey: travelBuddyQueryKeys.catalogHealth });
    }
  });
}

export function useSuggestionOutcomesForAdmin() {
  return useQuery({
    queryKey: travelBuddyQueryKeys.suggestionOutcomes,
    queryFn: () => dataClient.listSuggestionOutcomesForAdmin()
  });
}

export function useCatalogHealth() {
  return useQuery({
    queryKey: travelBuddyQueryKeys.catalogHealth,
    queryFn: () => dataClient.getCatalogHealth()
  });
}
