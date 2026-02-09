import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Product } from '../types/domain';
import { Badge } from './ui/Badge';
import { theme } from '../theme';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  onTryOn?: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress, onTryOn }) => {
  const formatPrice = (p: number) => p.toLocaleString('ru-RU') + ' \u20BD';

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.imageContainer}>
        <Ionicons
          name={product.category === 'shoes' ? 'footsteps-outline' : product.category === 'accessories' ? 'watch-outline' : 'shirt-outline'}
          size={40}
          color={theme.colors.text.secondary}
        />
        {product.isOnSale && (
          <View style={styles.badgePosition}>
            <Badge label="SALE" variant="sale" />
          </View>
        )}
        {product.isNew && !product.isOnSale && (
          <View style={styles.badgePosition}>
            <Badge label="NEW" variant="new" />
          </View>
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.brand}>{product.brand}</Text>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
          {product.originalPrice && (
            <Text style={styles.oldPrice}>{formatPrice(product.originalPrice)}</Text>
          )}
        </View>
        {onTryOn && (
          <TouchableOpacity style={styles.tryOnButton} onPress={onTryOn} activeOpacity={0.7}>
            <Ionicons name="body-outline" size={14} color={theme.colors.text.primary} />
            <Text style={styles.tryOnText}>Примерить</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.s,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    overflow: 'hidden',
  },
  imageContainer: {
    height: 160,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgePosition: {
    position: 'absolute',
    top: 8,
    left: 8,
  },
  info: {
    padding: 10,
  },
  brand: {
    fontSize: 10,
    fontWeight: '600',
    color: theme.colors.text.secondary,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  name: {
    fontSize: 13,
    fontWeight: '500',
    color: theme.colors.text.primary,
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  oldPrice: {
    fontSize: 12,
    color: theme.colors.text.secondary,
    textDecorationLine: 'line-through',
  },
  tryOnButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
    backgroundColor: theme.colors.accent,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  tryOnText: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
});
