import { create } from 'zustand';
import { Look, StyleCategory } from '../types/domain';
import { lookService } from '../services/mocks';

interface OutfitState {
  looks: Look[];
  currentLookIndex: number;
  selectedCategory: StyleCategory;
  loading: boolean;

  fetchLooks: (category?: StyleCategory) => Promise<void>;
  nextLook: () => void;
  previousLook: () => void;
  setLookIndex: (index: number) => void;
  setCategory: (cat: StyleCategory) => void;
  toggleLike: (lookId: string) => void;
}

export const useOutfitStore = create<OutfitState>((set, get) => ({
  looks: [],
  currentLookIndex: 0,
  selectedCategory: 'all',
  loading: false,

  fetchLooks: async (category?: StyleCategory) => {
    set({ loading: true });
    const cat = category || get().selectedCategory;
    const looks = await lookService.getLooks(cat);
    set({ looks, loading: false, currentLookIndex: 0 });
  },

  nextLook: () => {
    const { currentLookIndex, looks } = get();
    if (currentLookIndex < looks.length - 1) {
      set({ currentLookIndex: currentLookIndex + 1 });
    }
  },

  previousLook: () => {
    const { currentLookIndex } = get();
    if (currentLookIndex > 0) {
      set({ currentLookIndex: currentLookIndex - 1 });
    }
  },

  setLookIndex: (index) => set({ currentLookIndex: index }),

  setCategory: (cat) => {
    set({ selectedCategory: cat, currentLookIndex: 0 });
    get().fetchLooks(cat);
  },

  toggleLike: (lookId) => set((state) => ({
    looks: state.looks.map(l =>
      l.id === lookId ? { ...l, isLiked: !l.isLiked } : l
    ),
  })),
}));
