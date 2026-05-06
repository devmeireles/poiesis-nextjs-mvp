"use client";

import { create } from "zustand";

export type ProfileSectionId = "basics" | "budget" | "personality" | "practical";

interface ProfileDraftState {
  activeSection: ProfileSectionId;
  lastSavedAt: string | undefined;
  setActiveSection: (section: ProfileSectionId) => void;
  markSaved: () => void;
}

export const useProfileDraftStore = create<ProfileDraftState>((set) => ({
  activeSection: "basics",
  lastSavedAt: undefined,
  setActiveSection: (activeSection) => set({ activeSection }),
  markSaved: () => set({ lastSavedAt: new Date().toISOString() })
}));
