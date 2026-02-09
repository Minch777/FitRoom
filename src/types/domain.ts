export type ClothingCategory = 'tops' | 'bottoms' | 'shoes' | 'accessories' | 'outerwear' | 'dresses';
export type StyleCategory = 'all' | 'casual' | 'sport' | 'evening' | 'street' | 'business';
export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ProductColor {
  id: string;
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  category: ClothingCategory;
  styleCategory: StyleCategory;
  sizes: Size[];
  colors: ProductColor[];
  description: string;
  isOnSale: boolean;
  isNew: boolean;
}

export type OutfitPosition = 'hat' | 'top' | 'bottom' | 'shoes' | 'accessory' | 'bag';

export interface OutfitItem {
  product: Product;
  position: OutfitPosition;
  zIndex: number;
}

export interface Look {
  id: string;
  name: string;
  brandName: string;
  description: string;
  items: OutfitItem[];
  totalPrice: number;
  styleCategory: StyleCategory;
  isLiked: boolean;
  season: 'spring' | 'summer' | 'autumn' | 'winter' | 'all';
}

export interface LookCollection {
  id: string;
  title: string;
  description: string;
  looks: Look[];
  season: string;
}

export interface CartItem {
  product: Product;
  selectedSize: Size;
  selectedColor: ProductColor;
  quantity: number;
}

export interface UserMeasurements {
  height: number;
  weight: number;
  chest: number;
  waist: number;
  hips: number;
  shoeSize: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  measurements?: UserMeasurements;
  stylePreferences: StyleCategory[];
  favoriteBrands: string[];
  onboardingCompleted: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
}

export interface AIStylistRequest {
  occasion: 'date' | 'business' | 'casual' | 'party' | 'sport';
  season: 'spring' | 'summer' | 'autumn' | 'winter';
  budgetMin: number;
  budgetMax: number;
}
