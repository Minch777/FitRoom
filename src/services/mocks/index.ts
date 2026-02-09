import {
  Product, Look, LookCollection, CartItem, UserProfile,
  UserMeasurements, StyleCategory, ClothingCategory, Size, ProductColor,
  AIStylistRequest, OutfitItem, OutfitPosition,
} from '../../types/domain';
import {
  ICatalogService, ILookService, ICartService, IUserService, IFavoritesService,
} from '../api.types';

const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// ── MOCK PRODUCTS ──

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1', name: 'Oversize Hoodie "Lime"', brand: 'FashionOnline', price: 8900,
    category: 'tops', styleCategory: 'street', sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ id: 'c1', name: 'Lime', hex: '#CCFF00' }, { id: 'c2', name: 'Black', hex: '#000000' }],
    description: 'Премиальное oversize худи из плотного хлопка с фирменным лаймовым акцентом.',
    isOnSale: false, isNew: true,
  },
  {
    id: 'p2', name: 'Cargo Pants "Urban"', brand: 'FashionOnline', price: 7400,
    category: 'bottoms', styleCategory: 'street', sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ id: 'c3', name: 'Black', hex: '#1A1A1A' }, { id: 'c4', name: 'Khaki', hex: '#C3B091' }],
    description: 'Свободные карго-брюки с множеством карманов. Идеальны для street-стиля.',
    isOnSale: false, isNew: true,
  },
  {
    id: 'p3', name: 'Classic Sneakers "Air"', brand: 'FashionOnline', price: 12900,
    category: 'shoes', styleCategory: 'casual', sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ id: 'c5', name: 'White', hex: '#FFFFFF' }, { id: 'c6', name: 'Cream', hex: '#FFFDD0' }],
    description: 'Минималистичные кроссовки из натуральной кожи с мягкой подошвой.',
    isOnSale: false, isNew: false,
  },
  {
    id: 'p4', name: 'Slim Fit Blazer', brand: 'FashionOnline', price: 18500,
    category: 'outerwear', styleCategory: 'business', sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ id: 'c7', name: 'Navy', hex: '#1B2A4A' }, { id: 'c8', name: 'Charcoal', hex: '#36454F' }],
    description: 'Приталенный блейзер из итальянской ткани. Подходит для офиса и мероприятий.',
    isOnSale: false, isNew: false,
  },
  {
    id: 'p5', name: 'Cotton T-Shirt "Basic"', brand: 'FashionOnline', price: 3200,
    category: 'tops', styleCategory: 'casual', sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [{ id: 'c9', name: 'White', hex: '#FFFFFF' }, { id: 'c10', name: 'Black', hex: '#000000' }, { id: 'c11', name: 'Gray', hex: '#9CA3AF' }],
    description: 'Базовая футболка из 100% хлопка. Классический крой.',
    isOnSale: false, isNew: false,
  },
  {
    id: 'p6', name: 'Slim Chinos', brand: 'FashionOnline', price: 6800,
    category: 'bottoms', styleCategory: 'business', sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ id: 'c12', name: 'Beige', hex: '#F5F5DC' }, { id: 'c13', name: 'Navy', hex: '#1B2A4A' }],
    description: 'Зауженные чинос из эластичного хлопка. Комфортная посадка.',
    isOnSale: true, isNew: false, originalPrice: 8500,
  },
  {
    id: 'p7', name: 'Sport Zip Hoodie', brand: 'FashionOnline', price: 7900,
    category: 'tops', styleCategory: 'sport', sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ id: 'c14', name: 'Gray', hex: '#6B7280' }, { id: 'c15', name: 'Black', hex: '#111827' }],
    description: 'Спортивная худи на молнии из дышащей ткани.',
    isOnSale: false, isNew: true,
  },
  {
    id: 'p8', name: 'Jogger Pants "Flex"', brand: 'FashionOnline', price: 5900,
    category: 'bottoms', styleCategory: 'sport', sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ id: 'c16', name: 'Black', hex: '#111827' }, { id: 'c17', name: 'Gray', hex: '#6B7280' }],
    description: 'Спортивные джоггеры из эластичного трикотажа.',
    isOnSale: false, isNew: false,
  },
  {
    id: 'p9', name: 'Leather Chelsea Boots', brand: 'FashionOnline', price: 16900,
    category: 'shoes', styleCategory: 'evening', sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ id: 'c18', name: 'Black', hex: '#0A0A0A' }, { id: 'c19', name: 'Brown', hex: '#8B4513' }],
    description: 'Классические челси из натуральной кожи с эластичными вставками.',
    isOnSale: false, isNew: false,
  },
  {
    id: 'p10', name: 'Silk Evening Shirt', brand: 'FashionOnline', price: 11200,
    category: 'tops', styleCategory: 'evening', sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ id: 'c20', name: 'Black', hex: '#0A0A0A' }, { id: 'c21', name: 'White', hex: '#FAFAFA' }],
    description: 'Рубашка из натурального шёлка для вечерних мероприятий.',
    isOnSale: true, isNew: false, originalPrice: 14000,
  },
  {
    id: 'p11', name: 'Tailored Trousers', brand: 'FashionOnline', price: 9800,
    category: 'bottoms', styleCategory: 'evening', sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ id: 'c22', name: 'Black', hex: '#0A0A0A' }, { id: 'c23', name: 'Charcoal', hex: '#36454F' }],
    description: 'Классические брюки со стрелкой. Итальянская шерсть.',
    isOnSale: false, isNew: false,
  },
  {
    id: 'p12', name: 'Running Sneakers "Pulse"', brand: 'FashionOnline', price: 10900,
    category: 'shoes', styleCategory: 'sport', sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ id: 'c24', name: 'Neon', hex: '#CCFF00' }, { id: 'c25', name: 'Black', hex: '#111827' }],
    description: 'Лёгкие беговые кроссовки с амортизирующей подошвой.',
    isOnSale: false, isNew: true,
  },
  {
    id: 'p13', name: 'Canvas Tote Bag', brand: 'FashionOnline', price: 4500,
    category: 'accessories', styleCategory: 'casual', sizes: ['M'],
    colors: [{ id: 'c26', name: 'Natural', hex: '#F5F0E1' }, { id: 'c27', name: 'Black', hex: '#1A1A1A' }],
    description: 'Вместительная сумка-тоут из плотного хлопкового канваса.',
    isOnSale: false, isNew: false,
  },
  {
    id: 'p14', name: 'Leather Belt "Classic"', brand: 'FashionOnline', price: 3900,
    category: 'accessories', styleCategory: 'business', sizes: ['S', 'M', 'L'],
    colors: [{ id: 'c28', name: 'Black', hex: '#0A0A0A' }, { id: 'c29', name: 'Brown', hex: '#8B4513' }],
    description: 'Классический кожаный ремень с матовой пряжкой.',
    isOnSale: false, isNew: false,
  },
  {
    id: 'p15', name: 'Puffer Jacket "Warm"', brand: 'FashionOnline', price: 21900,
    category: 'outerwear', styleCategory: 'street', sizes: ['S', 'M', 'L', 'XL'],
    colors: [{ id: 'c30', name: 'Black', hex: '#0A0A0A' }, { id: 'c31', name: 'Olive', hex: '#556B2F' }],
    description: 'Объёмный пуховик с капюшоном. Утеплитель — пух/перо 90/10.',
    isOnSale: true, isNew: false, originalPrice: 27500,
  },
  {
    id: 'p16', name: 'Трикотажное платье "Knit"', brand: 'FashionOnline', price: 9400,
    category: 'dresses', styleCategory: 'casual', sizes: ['XS', 'S', 'M', 'L'],
    colors: [{ id: 'c32', name: 'Beige', hex: '#D2B48C' }, { id: 'c33', name: 'Black', hex: '#0A0A0A' }],
    description: 'Мягкое трикотажное платье миди. Универсальная модель на каждый день.',
    isOnSale: false, isNew: true,
  },
];

// ── MOCK LOOKS ──

const makeLook = (id: string, name: string, brand: string, desc: string, productIds: string[], positions: Array<{ pos: OutfitPosition; z: number }>, style: StyleCategory, season: Look['season']): Look => {
  const items: OutfitItem[] = productIds.map((pid, i) => ({
    product: MOCK_PRODUCTS.find(p => p.id === pid)!,
    position: positions[i].pos,
    zIndex: positions[i].z,
  }));
  return {
    id, name, brandName: brand, description: desc, items,
    totalPrice: items.reduce((s, it) => s + it.product.price, 0),
    styleCategory: style, isLiked: false, season,
  };
};

const MOCK_LOOKS: Look[] = [
  makeLook('look-1', 'Urban Explorer', 'FashionOnline', 'Уличный образ для повседневных приключений',
    ['p1', 'p2', 'p3'], [{ pos: 'top', z: 2 }, { pos: 'bottom', z: 1 }, { pos: 'shoes', z: 3 }], 'street', 'all'),
  makeLook('look-2', 'Business Sharp', 'FashionOnline', 'Деловой образ для уверенных встреч',
    ['p4', 'p6', 'p9', 'p14'], [{ pos: 'top', z: 2 }, { pos: 'bottom', z: 1 }, { pos: 'shoes', z: 3 }, { pos: 'accessory', z: 4 }], 'business', 'all'),
  makeLook('look-3', 'Sport Active', 'FashionOnline', 'Спортивный образ для активного дня',
    ['p7', 'p8', 'p12'], [{ pos: 'top', z: 2 }, { pos: 'bottom', z: 1 }, { pos: 'shoes', z: 3 }], 'sport', 'all'),
  makeLook('look-4', 'Evening Elegance', 'FashionOnline', 'Элегантный вечерний образ',
    ['p10', 'p11', 'p9'], [{ pos: 'top', z: 2 }, { pos: 'bottom', z: 1 }, { pos: 'shoes', z: 3 }], 'evening', 'all'),
  makeLook('look-5', 'Casual Friday', 'FashionOnline', 'Расслабленный образ на каждый день',
    ['p5', 'p6', 'p3', 'p13'], [{ pos: 'top', z: 2 }, { pos: 'bottom', z: 1 }, { pos: 'shoes', z: 3 }, { pos: 'bag', z: 4 }], 'casual', 'spring'),
  makeLook('look-6', 'Winter Street', 'FashionOnline', 'Тёплый уличный образ на зиму',
    ['p15', 'p2', 'p3'], [{ pos: 'top', z: 3 }, { pos: 'bottom', z: 1 }, { pos: 'shoes', z: 2 }], 'street', 'winter'),
  makeLook('look-7', 'Minimal Daily', 'FashionOnline', 'Минималистичный повседневный стиль',
    ['p5', 'p8', 'p3'], [{ pos: 'top', z: 2 }, { pos: 'bottom', z: 1 }, { pos: 'shoes', z: 3 }], 'casual', 'summer'),
  makeLook('look-8', 'Power Meeting', 'FashionOnline', 'Образ для важных переговоров',
    ['p4', 'p11', 'p9', 'p14'], [{ pos: 'top', z: 2 }, { pos: 'bottom', z: 1 }, { pos: 'shoes', z: 3 }, { pos: 'accessory', z: 4 }], 'business', 'autumn'),
];

// ── MOCK COLLECTIONS ──

const MOCK_COLLECTIONS: LookCollection[] = [
  {
    id: 'col-1', title: 'Весна 2026', description: 'Свежие образы для нового сезона',
    looks: MOCK_LOOKS.filter(l => l.season === 'spring' || l.season === 'all').slice(0, 4), season: 'spring',
  },
  {
    id: 'col-2', title: 'Street Essentials', description: 'Ключевые уличные образы сезона',
    looks: MOCK_LOOKS.filter(l => l.styleCategory === 'street'), season: 'all',
  },
  {
    id: 'col-3', title: 'Office Ready', description: 'Деловой гардероб без компромиссов',
    looks: MOCK_LOOKS.filter(l => l.styleCategory === 'business'), season: 'all',
  },
];

// ── MOCK USER ──

let mockProfile: UserProfile = {
  id: 'u1', name: 'Александр', email: 'alex@example.com',
  measurements: { height: 180, weight: 75, chest: 98, waist: 82, hips: 96, shoeSize: 43 },
  stylePreferences: ['street', 'casual', 'business'],
  favoriteBrands: ['FashionOnline'],
  onboardingCompleted: true,
};

// ── SERVICES ──

class CatalogService implements ICatalogService {
  async getProducts(category?: ClothingCategory, style?: StyleCategory): Promise<Product[]> {
    await delay();
    let result = [...MOCK_PRODUCTS];
    if (category) result = result.filter(p => p.category === category);
    if (style && style !== 'all') result = result.filter(p => p.styleCategory === style);
    return result;
  }

  async getProductById(id: string): Promise<Product | null> {
    await delay();
    return MOCK_PRODUCTS.find(p => p.id === id) || null;
  }

  async searchProducts(query: string): Promise<Product[]> {
    await delay();
    const q = query.toLowerCase();
    return MOCK_PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }
}

class LookService implements ILookService {
  private looks = [...MOCK_LOOKS];

  async getLooks(style?: StyleCategory): Promise<Look[]> {
    await delay();
    if (style && style !== 'all') return this.looks.filter(l => l.styleCategory === style);
    return [...this.looks];
  }

  async getLookById(id: string): Promise<Look | null> {
    await delay();
    return this.looks.find(l => l.id === id) || null;
  }

  async getCollections(): Promise<LookCollection[]> {
    await delay();
    return [...MOCK_COLLECTIONS];
  }

  async toggleLookLike(lookId: string): Promise<Look> {
    await delay();
    const look = this.looks.find(l => l.id === lookId);
    if (look) look.isLiked = !look.isLiked;
    return { ...look! };
  }

  async getOutfitOfTheDay(): Promise<Look> {
    await delay();
    const dayIndex = new Date().getDate() % this.looks.length;
    return { ...this.looks[dayIndex] };
  }

  async getAISuggestions(request: AIStylistRequest): Promise<Look[]> {
    await delay(500);
    const styleMap: Record<AIStylistRequest['occasion'], StyleCategory> = {
      date: 'evening', business: 'business', casual: 'casual', party: 'evening', sport: 'sport',
    };
    const targetStyle = styleMap[request.occasion];
    const filtered = this.looks.filter(l =>
      (l.styleCategory === targetStyle || l.styleCategory === 'casual') &&
      l.totalPrice >= request.budgetMin && l.totalPrice <= request.budgetMax
    );
    return filtered.length > 0 ? filtered.slice(0, 3) : this.looks.slice(0, 3);
  }
}

class CartService implements ICartService {
  private items: CartItem[] = [];

  async getCart(): Promise<CartItem[]> {
    await delay();
    return [...this.items];
  }

  async addToCart(product: Product, size: Size, color: ProductColor): Promise<CartItem[]> {
    await delay();
    const existing = this.items.find(
      i => i.product.id === product.id && i.selectedSize === size && i.selectedColor.id === color.id
    );
    if (existing) {
      existing.quantity += 1;
    } else {
      this.items.push({ product, selectedSize: size, selectedColor: color, quantity: 1 });
    }
    return [...this.items];
  }

  async removeFromCart(productId: string): Promise<CartItem[]> {
    await delay();
    this.items = this.items.filter(i => i.product.id !== productId);
    return [...this.items];
  }

  async updateQuantity(productId: string, quantity: number): Promise<CartItem[]> {
    await delay();
    if (quantity <= 0) {
      this.items = this.items.filter(i => i.product.id !== productId);
    } else {
      const item = this.items.find(i => i.product.id === productId);
      if (item) item.quantity = quantity;
    }
    return [...this.items];
  }
}

class UserService implements IUserService {
  async getProfile(): Promise<UserProfile> {
    await delay();
    return { ...mockProfile };
  }

  async updateMeasurements(m: UserMeasurements): Promise<UserProfile> {
    await delay();
    mockProfile = { ...mockProfile, measurements: m };
    return { ...mockProfile };
  }

  async updateStylePreferences(prefs: StyleCategory[]): Promise<UserProfile> {
    await delay();
    mockProfile = { ...mockProfile, stylePreferences: prefs };
    return { ...mockProfile };
  }
}

class FavoritesService implements IFavoritesService {
  private favLookIds: Set<string> = new Set();
  private favProductIds: Set<string> = new Set();

  async getFavoriteLooks(): Promise<Look[]> {
    await delay();
    return MOCK_LOOKS.filter(l => this.favLookIds.has(l.id));
  }

  async getFavoriteProducts(): Promise<Product[]> {
    await delay();
    return MOCK_PRODUCTS.filter(p => this.favProductIds.has(p.id));
  }

  async toggleProductFavorite(productId: string): Promise<void> {
    await delay();
    if (this.favProductIds.has(productId)) this.favProductIds.delete(productId);
    else this.favProductIds.add(productId);
  }

  async toggleLookFavorite(lookId: string): Promise<void> {
    await delay();
    if (this.favLookIds.has(lookId)) this.favLookIds.delete(lookId);
    else this.favLookIds.add(lookId);
  }
}

export const catalogService = new CatalogService();
export const lookService = new LookService();
export const cartService = new CartService();
export const userService = new UserService();
export const favoritesService = new FavoritesService();
