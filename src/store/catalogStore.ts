import { create } from 'zustand';
import { Product, ClothingCategory, StyleCategory } from '../types/domain';
import { catalogService } from '../services/mocks';

interface CatalogState {
  products: Product[];
  filteredProducts: Product[];
  searchQuery: string;
  selectedCategory: ClothingCategory | null;
  selectedStyle: StyleCategory;
  loading: boolean;

  fetchProducts: () => Promise<void>;
  search: (query: string) => void;
  setCategory: (cat: ClothingCategory | null) => void;
  setStyle: (style: StyleCategory) => void;
}

export const useCatalogStore = create<CatalogState>((set, get) => ({
  products: [],
  filteredProducts: [],
  searchQuery: '',
  selectedCategory: null,
  selectedStyle: 'all',
  loading: false,

  fetchProducts: async () => {
    set({ loading: true });
    const { selectedCategory, selectedStyle } = get();
    const products = await catalogService.getProducts(
      selectedCategory || undefined,
      selectedStyle
    );
    set({ products, filteredProducts: products, loading: false });
  },

  search: (query) => {
    const { products } = get();
    const q = query.toLowerCase();
    const filtered = q
      ? products.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
        )
      : products;
    set({ searchQuery: query, filteredProducts: filtered });
  },

  setCategory: (cat) => {
    set({ selectedCategory: cat });
    get().fetchProducts();
  },

  setStyle: (style) => {
    set({ selectedStyle: style });
    get().fetchProducts();
  },
}));
