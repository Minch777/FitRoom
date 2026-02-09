import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCartStore } from '../src/store/cartStore';
import { theme } from '../src/theme';

const THEME = {
  bg: '#FAFAFA',
  text: '#000000',
  secondaryText: '#666666',
  accent: '#CCFF00',
  border: '#E5E5E5',
  cardBg: '#FFFFFF',
};

export default function CheckoutScreen() {
  const router = useRouter();
  const { items, getTotal, clearCart } = useCartStore();

  const formatPrice = (p: number) => p.toLocaleString('ru-RU') + ' \u20BD';
  const total = getTotal();
  const delivery = 0;

  const handleOrder = () => {
    clearCart();
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={22} color={THEME.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Оформление</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Delivery */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Доставка</Text>
          <View style={styles.card}>
            <Ionicons name="location-outline" size={20} color={THEME.text} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.cardTitle}>Укажите адрес доставки</Text>
              <Text style={styles.cardSubtitle}>Бесплатная доставка от 10 000 \u20BD</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={THEME.secondaryText} />
          </View>
        </View>

        {/* Payment */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Оплата</Text>
          <View style={styles.card}>
            <Ionicons name="card-outline" size={20} color={THEME.text} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.cardTitle}>Способ оплаты</Text>
              <Text style={styles.cardSubtitle}>Выберите карту или СБП</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={THEME.secondaryText} />
          </View>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ваш заказ</Text>
          {items.map((item) => (
            <View key={item.product.id} style={styles.orderItem}>
              <Text style={styles.orderItemName} numberOfLines={1}>
                {item.product.name} x{item.quantity}
              </Text>
              <Text style={styles.orderItemPrice}>
                {formatPrice(item.product.price * item.quantity)}
              </Text>
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totals}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Товары</Text>
            <Text style={styles.totalValue}>{formatPrice(total)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Доставка</Text>
            <Text style={[styles.totalValue, { color: theme.colors.success }]}>
              {delivery === 0 ? 'Бесплатно' : formatPrice(delivery)}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={styles.grandTotalLabel}>Итого</Text>
            <Text style={styles.grandTotalValue}>{formatPrice(total + delivery)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.orderButton}
          onPress={handleOrder}
          activeOpacity={0.7}
        >
          <Text style={styles.orderButtonText}>ОПЛАТИТЬ {formatPrice(total + delivery)}</Text>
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 56,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: THEME.cardBg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: THEME.border,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: THEME.text,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 140,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: THEME.text,
    marginBottom: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.cardBg,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: THEME.text,
  },
  cardSubtitle: {
    fontSize: 12,
    color: THEME.secondaryText,
    marginTop: 2,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  orderItemName: {
    flex: 1,
    fontSize: 14,
    color: THEME.text,
    marginRight: 12,
  },
  orderItemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: THEME.text,
  },
  totals: {
    backgroundColor: THEME.cardBg,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  totalLabel: {
    fontSize: 14,
    color: THEME.secondaryText,
  },
  totalValue: {
    fontSize: 14,
    fontWeight: '500',
    color: THEME.text,
  },
  divider: {
    height: 1,
    backgroundColor: THEME.border,
    marginVertical: 8,
  },
  grandTotalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: THEME.text,
  },
  grandTotalValue: {
    fontSize: 20,
    fontWeight: '700',
    color: THEME.text,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    paddingBottom: 40,
    backgroundColor: THEME.bg,
    borderTopWidth: 1,
    borderTopColor: THEME.border,
  },
  orderButton: {
    height: 56,
    backgroundColor: THEME.text,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orderButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFF',
    letterSpacing: 0.5,
  },
});
