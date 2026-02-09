import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCartStore } from '../src/store/cartStore';
import { CartItemComponent } from '../src/components/CartItem';
import { theme } from '../src/theme';

const THEME = {
  bg: '#FAFAFA',
  text: '#000000',
  secondaryText: '#666666',
  accent: '#CCFF00',
  border: '#E5E5E5',
};

export default function CartScreen() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, getTotal, clearCart } = useCartStore();

  const formatPrice = (p: number) => p.toLocaleString('ru-RU') + ' \u20BD';
  const total = getTotal();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={24} color={THEME.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Корзина</Text>
        {items.length > 0 && (
          <TouchableOpacity onPress={clearCart} activeOpacity={0.7}>
            <Text style={styles.clearText}>Очистить</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Items */}
      {items.length > 0 ? (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.product.id + item.selectedSize + item.selectedColor.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <CartItemComponent
                item={item}
                onRemove={() => removeItem(item.product.id)}
                onUpdateQuantity={(q) => updateQuantity(item.product.id, q)}
              />
            )}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          />

          {/* Footer */}
          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Итого</Text>
              <Text style={styles.totalValue}>{formatPrice(total)}</Text>
            </View>
            <TouchableOpacity
              style={styles.checkoutButton}
              onPress={() => router.push('/checkout')}
              activeOpacity={0.7}
            >
              <Text style={styles.checkoutText}>ОФОРМИТЬ ЗАКАЗ</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View style={styles.empty}>
          <Ionicons name="bag-outline" size={56} color="#D1D5DB" />
          <Text style={styles.emptyTitle}>Корзина пуста</Text>
          <Text style={styles.emptyText}>Добавьте товары из каталога или примерьте образ</Text>
          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Text style={styles.shopButtonText}>К ПОКУПКАМ</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: THEME.border,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: THEME.text,
  },
  clearText: {
    fontSize: 14,
    color: THEME.secondaryText,
  },
  listContent: {
    padding: 16,
    paddingBottom: 200,
  },
  // Footer
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: THEME.bg,
    borderTopWidth: 1,
    borderTopColor: THEME.border,
    padding: 16,
    paddingBottom: 40,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 16,
    color: THEME.secondaryText,
  },
  totalValue: {
    fontSize: 24,
    fontWeight: '700',
    color: THEME.text,
  },
  checkoutButton: {
    height: 56,
    backgroundColor: THEME.text,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFF',
    letterSpacing: 0.5,
  },
  // Empty
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingBottom: 80,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: THEME.text,
  },
  emptyText: {
    fontSize: 14,
    color: THEME.secondaryText,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  shopButton: {
    marginTop: 16,
    paddingHorizontal: 32,
    paddingVertical: 14,
    backgroundColor: THEME.accent,
    borderRadius: 16,
  },
  shopButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: THEME.text,
    letterSpacing: 0.5,
  },
});
