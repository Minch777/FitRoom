import { create } from 'zustand';
import { Look, Product } from '../types/domain';
import { favoritesService } from '../services/mocks';

interface FavoritesState {
  favoriteLooks: Look[];
  favoriteProducts: Product[];
  loading: boolean;

  fetchFavorites: () => Promise<void>;
  toggleLookFavorite: (lookId: string) => Promise<void>;
  toggleProductFavorite: (productId: string) => Promise<void>;
}

export const useFavoritesStore = create<FavoritesState>((set) => ({
  favoriteLooks: [],
  favoriteProducts: [],
  loading: false,

  fetchFavorites: async () => {
    set({ loading: true });
    const [looks, products] = await Promise.all([
      favoritesService.getFavoriteLooks(),
      favoritesService.getFavoriteProducts(),
    ]);
    set({ favoriteLooks: looks, favoriteProducts: products, loading: false });
  },

  toggleLookFavorite: async (lookId) => {
    await favoritesService.toggleLookFavorite(lookId);
    const looks = await favoritesService.getFavoriteLooks();
    set({ favoriteLooks: looks });
  },

  toggleProductFavorite: async (productId) => {
    await favoritesService.toggleProductFavorite(productId);
    const products = await favoritesService.getFavoriteProducts();
    set({ favoriteProducts: products });
  },
}));
