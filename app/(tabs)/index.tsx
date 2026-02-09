import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useOutfitStore } from '../../src/store/outfitStore';
import { useCartStore } from '../../src/store/cartStore';
import { OutfitCarousel } from '../../src/components/OutfitCarousel';
import { CategoryChips } from '../../src/components/CategoryChips';
import { theme } from '../../src/theme';

const { width } = Dimensions.get('window');

const THEME = {
  bg: '#FAFAFA',
  text: '#000000',
  secondaryText: '#666666',
  border: '#E5E5E5',
  cardBg: '#FFFFFF',
  accent: '#CCFF00',
};

export default function HomeScreen() {
  const router = useRouter();
  const {
    looks, currentLookIndex, selectedCategory, loading,
    fetchLooks, nextLook, previousLook, setCategory, toggleLike,
  } = useOutfitStore();
  const cartItemCount = useCartStore((s) => s.getItemCount());

  useEffect(() => {
    fetchLooks();
  }, []);

  const currentLook = looks[currentLookIndex];
  const formatPrice = (p: number) => p.toLocaleString('ru-RU') + ' \u20BD';

  if (loading && looks.length === 0) {
    return (
      <View style={styles.loading}>
        <Text style={{ color: THEME.secondaryText }}>Загрузка...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>FO</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.headerIcon} activeOpacity={0.7}>
              <Ionicons name="notifications-outline" size={22} color={THEME.text} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerIcon}
              onPress={() => router.push('/cart')}
              activeOpacity={0.7}
            >
              <Ionicons name="bag-outline" size={22} color={THEME.text} />
              {cartItemCount > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cartItemCount}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Swipe Hint */}
        <View style={styles.swipeHint}>
          <Text style={styles.swipeHintText}>Свайпай для новых образов</Text>
          <Ionicons name="arrow-forward" size={14} color={THEME.secondaryText} />
        </View>

        {/* Category Chips */}
        <CategoryChips selected={selectedCategory} onSelect={setCategory} />

        {/* Avatar + Outfit Carousel */}
        <View style={styles.carouselSection}>
          {/* Like Button */}
          {currentLook && (
            <TouchableOpacity
              style={styles.likeButton}
              onPress={() => toggleLike(currentLook.id)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={currentLook.isLiked ? 'heart' : 'heart-outline'}
                size={24}
                color={currentLook.isLiked ? theme.colors.error : THEME.text}
              />
            </TouchableOpacity>
          )}

          {looks.length > 0 ? (
            <OutfitCarousel
              looks={looks}
              currentIndex={currentLookIndex}
              onNext={nextLook}
              onPrevious={previousLook}
            />
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="shirt-outline" size={48} color={THEME.secondaryText} />
              <Text style={styles.emptyText}>Нет образов в этой категории</Text>
            </View>
          )}
        </View>

        {/* Dots Indicator */}
        {looks.length > 0 && (
          <View style={styles.dotsContainer}>
            {looks.map((_, i) => (
              <View
                key={i}
                style={[styles.dot, i === currentLookIndex && styles.dotActive]}
              />
            ))}
          </View>
        )}

        {/* Look Info */}
        {currentLook && (
          <View style={styles.lookInfo}>
            <View style={styles.lookInfoLeft}>
              <Text style={styles.lookBrand}>{currentLook.brandName}</Text>
              <Text style={styles.lookName}>{currentLook.name}</Text>
            </View>
            <Text style={styles.lookPrice}>{formatPrice(currentLook.totalPrice)}</Text>
          </View>
        )}

        {/* Items in Look */}
        {currentLook && (
          <View style={styles.lookItems}>
            {currentLook.items.map((item, i) => (
              <TouchableOpacity
                key={i}
                style={styles.lookItemChip}
                onPress={() => router.push(`/product/${item.product.id}`)}
                activeOpacity={0.7}
              >
                <Text style={styles.lookItemText}>{item.product.name}</Text>
                <Text style={styles.lookItemPrice}>{formatPrice(item.product.price)}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Action Buttons */}
        {currentLook && (
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.tryOnButton} activeOpacity={0.7}>
              <Ionicons name="body-outline" size={18} color={THEME.text} />
              <Text style={styles.tryOnText}>ПРИМЕРИТЬ</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cartButton}
              onPress={() => router.push('/cart')}
              activeOpacity={0.7}
            >
              <Ionicons name="bag-outline" size={18} color={THEME.text} />
              <Text style={styles.cartButtonText}>В КОРЗИНУ</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* AI Stylist Promo */}
        <TouchableOpacity
          style={styles.aiPromo}
          onPress={() => router.push('/ai-stylist')}
          activeOpacity={0.7}
        >
          <View style={styles.aiPromoBadge}>
            <Text style={styles.aiPromoLabel}>AI СТИЛИСТ</Text>
          </View>
          <Text style={styles.aiPromoText}>Подберём образ под ваш случай</Text>
          <Ionicons name="arrow-forward" size={16} color={THEME.text} />
        </TouchableOpacity>
      </ScrollView>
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
  scrollContent: {
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 120,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  logo: {
    fontSize: 28,
    fontWeight: '900',
    color: THEME.text,
    letterSpacing: -1,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 12,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: THEME.cardBg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: THEME.border,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: THEME.accent,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  cartBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: THEME.text,
  },
  // Swipe Hint
  swipeHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  swipeHintText: {
    fontSize: 12,
    color: THEME.secondaryText,
  },
  // Carousel Section
  carouselSection: {
    position: 'relative',
    marginVertical: 8,
  },
  likeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 20,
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
  emptyState: {
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
    color: THEME.secondaryText,
  },
  // Dots
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 12,
    marginBottom: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D1D5DB',
  },
  dotActive: {
    backgroundColor: THEME.text,
    width: 24,
  },
  // Look Info
  lookInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  lookInfoLeft: {
    flex: 1,
  },
  lookBrand: {
    fontSize: 11,
    fontWeight: '600',
    color: THEME.secondaryText,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  lookName: {
    fontSize: 20,
    fontWeight: '700',
    color: THEME.text,
  },
  lookPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: THEME.text,
  },
  // Look Items
  lookItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  lookItemChip: {
    backgroundColor: THEME.cardBg,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  lookItemText: {
    fontSize: 12,
    fontWeight: '500',
    color: THEME.text,
  },
  lookItemPrice: {
    fontSize: 11,
    color: THEME.secondaryText,
    marginTop: 2,
  },
  // Action Buttons
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  tryOnButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    backgroundColor: THEME.accent,
    borderRadius: 16,
  },
  tryOnText: {
    fontSize: 14,
    fontWeight: '700',
    color: THEME.text,
    letterSpacing: 0.5,
  },
  cartButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    backgroundColor: 'transparent',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: THEME.text,
  },
  cartButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: THEME.text,
    letterSpacing: 0.5,
  },
  // AI Promo
  aiPromo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: THEME.cardBg,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  aiPromoBadge: {
    backgroundColor: THEME.accent,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  aiPromoLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: THEME.text,
    letterSpacing: 0.5,
  },
  aiPromoText: {
    flex: 1,
    fontSize: 13,
    color: THEME.text,
    fontWeight: '500',
  },
});
