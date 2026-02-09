import { create } from 'zustand';
import { UserProfile, UserMeasurements, StyleCategory } from '../types/domain';
import { userService } from '../services/mocks';

interface UserState {
  profile: UserProfile | null;
  loading: boolean;

  fetchProfile: () => Promise<void>;
  updateMeasurements: (m: UserMeasurements) => Promise<void>;
  updateStylePreferences: (prefs: StyleCategory[]) => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  profile: null,
  loading: false,

  fetchProfile: async () => {
    set({ loading: true });
    const profile = await userService.getProfile();
    set({ profile, loading: false });
  },

  updateMeasurements: async (m) => {
    const profile = await userService.updateMeasurements(m);
    set({ profile });
  },

  updateStylePreferences: async (prefs) => {
    const profile = await userService.updateStylePreferences(prefs);
    set({ profile });
  },
}));
