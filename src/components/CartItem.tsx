import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartItem as CartItemType } from '../types/domain';
import { theme } from '../theme';

interface CartItemProps {
  item: CartItemType;
  onRemove: () => void;
  onUpdateQuantity: (q: number) => void;
}

export const CartItemComponent: React.FC<CartItemProps> = ({ item, onRemove, onUpdateQuantity }) => {
  const formatPrice = (p: number) => p.toLocaleString('ru-RU') + ' \u20BD';

  return (
    <View style={styles.container}>
      <View style={styles.imageBox}>
        <Ionicons name="shirt-outline" size={28} color={theme.colors.text.secondary} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{item.product.name}</Text>
        <Text style={styles.details}>
          {item.selectedSize} / {item.selectedColor.name}
        </Text>
        <Text style={styles.price}>{formatPrice(item.product.price)}</Text>
      </View>
      <View style={styles.actions}>
        <View style={styles.quantityRow}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => onUpdateQuantity(item.quantity - 1)}
            activeOpacity={0.7}
          >
            <Text style={styles.qtyBtnText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantity}>{item.quantity}</Text>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => onUpdateQuantity(item.quantity + 1)}
            activeOpacity={0.7}
          >
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={onRemove} activeOpacity={0.7}>
          <Ionicons name="trash-outline" size={18} color={theme.colors.text.secondary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.s,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  imageBox: {
    width: 60,
    height: 60,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  details: {
    fontSize: 12,
    color: theme.colors.text.secondary,
    marginTop: 2,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginTop: 4,
  },
  actions: {
    alignItems: 'center',
    gap: 8,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  quantity: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text.primary,
    minWidth: 20,
    textAlign: 'center',
  },
});
