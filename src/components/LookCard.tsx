import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Look } from '../types/domain';
import { theme } from '../theme';

interface LookCardProps {
  look: Look;
  onPress: () => void;
  width?: number;
}

const POSITION_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  hat: 'ribbon-outline',
  top: 'shirt-outline',
  bottom: 'cut-outline',
  shoes: 'footsteps-outline',
  accessory: 'watch-outline',
  bag: 'bag-handle-outline',
};

export const LookCard: React.FC<LookCardProps> = ({ look, onPress, width = 240 }) => {
  const formatPrice = (p: number) => p.toLocaleString('ru-RU') + ' \u20BD';

  return (
    <TouchableOpacity style={[styles.card, { width }]} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.imageContainer}>
        <View style={styles.itemsPreview}>
          {look.items.slice(0, 3).map((item, i) => (
            <View key={i} style={styles.previewItem}>
              <Ionicons name={POSITION_ICONS[item.position] || 'ellipse-outline'} size={20} color={theme.colors.text.secondary} />
            </View>
          ))}
          {look.items.length > 3 && (
            <View style={styles.previewItem}>
              <Text style={styles.moreText}>+{look.items.length - 3}</Text>
            </View>
          )}
        </View>
        {look.isLiked && (
          <View style={styles.likeIcon}>
            <Ionicons name="heart" size={16} color={theme.colors.error} />
          </View>
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.brand}>{look.brandName}</Text>
        <Text style={styles.name} numberOfLines={1}>{look.name}</Text>
        <View style={styles.footer}>
          <Text style={styles.price}>{formatPrice(look.totalPrice)}</Text>
          <Text style={styles.itemCount}>{look.items.length} вещей</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.m,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    overflow: 'hidden',
  },
  imageContainer: {
    height: 140,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  itemsPreview: {
    flexDirection: 'row',
    gap: 12,
  },
  previewItem: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  moreText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.text.secondary,
  },
  likeIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  info: {
    padding: 12,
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
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  itemCount: {
    fontSize: 12,
    color: theme.colors.text.secondary,
  },
});
