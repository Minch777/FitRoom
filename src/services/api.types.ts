import { Product, Look, LookCollection, CartItem, UserProfile, UserMeasurements, StyleCategory, ClothingCategory, Size, ProductColor, AIStylistRequest } from '../types/domain';

export interface ICatalogService {
  getProducts(category?: ClothingCategory, style?: StyleCategory): Promise<Product[]>;
  getProductById(id: string): Promise<Product | null>;
  searchProducts(query: string): Promise<Product[]>;
}

export interface ILookService {
  getLooks(style?: StyleCategory): Promise<Look[]>;
  getLookById(id: string): Promise<Look | null>;
  getCollections(): Promise<LookCollection[]>;
  toggleLookLike(lookId: string): Promise<Look>;
  getOutfitOfTheDay(): Promise<Look>;
  getAISuggestions(request: AIStylistRequest): Promise<Look[]>;
}

export interface ICartService {
  getCart(): Promise<CartItem[]>;
  addToCart(product: Product, size: Size, color: ProductColor): Promise<CartItem[]>;
  removeFromCart(productId: string): Promise<CartItem[]>;
  updateQuantity(productId: string, quantity: number): Promise<CartItem[]>;
}

export interface IUserService {
  getProfile(): Promise<UserProfile>;
  updateMeasurements(m: UserMeasurements): Promise<UserProfile>;
  updateStylePreferences(prefs: StyleCategory[]): Promise<UserProfile>;
}

export interface IFavoritesService {
  getFavoriteLooks(): Promise<Look[]>;
  getFavoriteProducts(): Promise<Product[]>;
  toggleProductFavorite(productId: string): Promise<void>;
  toggleLookFavorite(lookId: string): Promise<void>;
}
