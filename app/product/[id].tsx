import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Product, Size, ProductColor } from '../../src/types/domain';
import { catalogService } from '../../src/services/mocks';
import { useCartStore } from '../../src/store/cartStore';
import { SizeSelector } from '../../src/components/SizeSelector';
import { theme } from '../../src/theme';

const { width } = Dimensions.get('window');

const THEME = {
  bg: '#FAFAFA',
  text: '#000000',
  secondaryText: '#666666',
  accent: '#CCFF00',
  border: '#E5E5E5',
  cardBg: '#FFFFFF',
};

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    const p = await catalogService.getProductById(id);
    if (p) {
      setProduct(p);
      setSelectedColor(p.colors[0]);
    }
  };

  const handleAddToCart = () => {
    if (product && selectedSize && selectedColor) {
      addItem(product, selectedSize, selectedColor);
      router.push('/cart');
    }
  };

  const formatPrice = (p: number) => p.toLocaleString('ru-RU') + ' \u20BD';

  if (!product) {
    return (
      <View style={styles.loading}>
        <Text style={{ color: THEME.secondaryText }}>Загрузка...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={22} color={THEME.text} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.backButton} activeOpacity={0.7}>
          <Ionicons name="heart-outline" size={22} color={THEME.text} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Ionicons
            name={product.category === 'shoes' ? 'footsteps-outline' : 'shirt-outline'}
            size={64}
            color={THEME.secondaryText}
          />
          {product.isOnSale && (
            <View style={styles.saleBadge}>
              <Text style={styles.saleBadgeText}>SALE</Text>
            </View>
          )}
          {product.isNew && (
            <View style={[styles.saleBadge, { backgroundColor: THEME.text }]}>
              <Text style={[styles.saleBadgeText, { color: '#FFF' }]}>NEW</Text>
            </View>
          )}
        </View>

        {/* Info */}
        <View style={styles.info}>
          <Text style={styles.brand}>{product.brand}</Text>
          <Text style={styles.productName}>{product.name}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatPrice(product.price)}</Text>
            {product.originalPrice && (
              <Text style={styles.oldPrice}>{formatPrice(product.originalPrice)}</Text>
            )}
          </View>

          <Text style={styles.description}>{product.description}</Text>

          {/* Color Selection */}
          <Text style={styles.sectionLabel}>ЦВЕТ</Text>
          <View style={styles.colorRow}>
            {product.colors.map((color) => (
              <TouchableOpacity
                key={color.id}
                style={[
                  styles.colorBtn,
                  { backgroundColor: color.hex },
                  selectedColor?.id === color.id && styles.colorBtnSelected,
                ]}
                onPress={() => setSelectedColor(color)}
                activeOpacity={0.7}
              />
            ))}
          </View>
          {selectedColor && (
            <Text style={styles.colorName}>{selectedColor.name}</Text>
          )}

          {/* Size Selection */}
          <Text style={styles.sectionLabel}>РАЗМЕР</Text>
          <SizeSelector
            sizes={product.sizes}
            selected={selectedSize}
            onSelect={setSelectedSize}
            recommendedSize="M"
          />
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.tryOnAction} activeOpacity={0.7}>
          <Ionicons name="body-outline" size={18} color={THEME.text} />
          <Text style={styles.tryOnActionText}>ПРИМЕРИТЬ</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.addToCartAction, (!selectedSize || !selectedColor) && styles.disabledAction]}
          onPress={handleAddToCart}
          disabled={!selectedSize || !selectedColor}
          activeOpacity={0.7}
        >
          <Ionicons name="bag-outline" size={18} color="#FFF" />
          <Text style={styles.addToCartText}>В КОРЗИНУ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.bg,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: THEME.bg,
  },
  topBar: {
    position: 'absolute',
    top: 50,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  imageContainer: {
    width: width,
    height: width * 0.85,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saleBadge: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    backgroundColor: theme.colors.sale,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  saleBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFF',
    letterSpacing: 0.5,
  },
  info: {
    padding: 16,
  },
  brand: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.secondaryText,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  productName: {
    fontSize: 24,
    fontWeight: '700',
    color: THEME.text,
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  price: {
    fontSize: 24,
    fontWeight: '700',
    color: THEME.text,
  },
  oldPrice: {
    fontSize: 16,
    color: THEME.secondaryText,
    textDecorationLine: 'line-through',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: THEME.secondaryText,
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.secondaryText,
    letterSpacing: 0.5,
    marginBottom: 10,
  },
  colorRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 6,
  },
  colorBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorBtnSelected: {
    borderColor: THEME.accent,
    borderWidth: 3,
  },
  colorName: {
    fontSize: 12,
    color: THEME.secondaryText,
    marginBottom: 20,
  },
  // Bottom Actions
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    paddingBottom: 40,
    backgroundColor: THEME.bg,
    borderTopWidth: 1,
    borderTopColor: THEME.border,
  },
  tryOnAction: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    backgroundColor: THEME.accent,
    borderRadius: 16,
  },
  tryOnActionText: {
    fontSize: 13,
    fontWeight: '700',
    color: THEME.text,
    letterSpacing: 0.5,
  },
  addToCartAction: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    backgroundColor: THEME.text,
    borderRadius: 16,
  },
  addToCartText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFF',
    letterSpacing: 0.5,
  },
  disabledAction: {
    opacity: 0.4,
  },
});
