import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useFavoritesStore } from '../../src/store/favoritesStore';
import { LookCard } from '../../src/components/LookCard';
import { ProductCard } from '../../src/components/ProductCard';
import { theme } from '../../src/theme';

const { width } = Dimensions.get('window');

const THEME = {
  bg: '#FAFAFA',
  text: '#000000',
  secondaryText: '#666666',
  accent: '#CCFF00',
};

export default function FavoritesScreen() {
  const router = useRouter();
  const { favoriteLooks, favoriteProducts, fetchFavorites } = useFavoritesStore();
  const [tab, setTab] = useState<'looks' | 'items'>('looks');

  useEffect(() => {
    fetchFavorites();
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>Избранное</Text>

      {/* Tabs */}
      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tab, tab === 'looks' && styles.tabActive]}
          onPress={() => setTab('looks')}
          activeOpacity={0.7}
        >
          <Text style={[styles.tabText, tab === 'looks' && styles.tabTextActive]}>Образы</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, tab === 'items' && styles.tabActive]}
          onPress={() => setTab('items')}
          activeOpacity={0.7}
        >
          <Text style={[styles.tabText, tab === 'items' && styles.tabTextActive]}>Вещи</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {tab === 'looks' ? (
        favoriteLooks.length > 0 ? (
          <FlatList
            data={favoriteLooks}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <LookCard look={item} onPress={() => {}} width={width - 32} />
            )}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          />
        ) : (
          <View style={styles.empty}>
            <Ionicons name="heart-outline" size={48} color="#D1D5DB" />
            <Text style={styles.emptyTitle}>Пока пусто</Text>
            <Text style={styles.emptyText}>Нажмите сердечко на образе, чтобы сохранить его</Text>
          </View>
        )
      ) : (
        favoriteProducts.length > 0 ? (
          <FlatList
            data={favoriteProducts}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.gridRow}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                onPress={() => router.push(`/product/${item.id}`)}
              />
            )}
          />
        ) : (
          <View style={styles.empty}>
            <Ionicons name="shirt-outline" size={48} color="#D1D5DB" />
            <Text style={styles.emptyTitle}>Пока пусто</Text>
            <Text style={styles.emptyText}>Добавляйте вещи в избранное из каталога</Text>
          </View>
        )
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.bg,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: THEME.text,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 16,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#F0F0F0',
  },
  tabActive: {
    backgroundColor: THEME.text,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: THEME.secondaryText,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 120,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 100,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: THEME.text,
  },
  emptyText: {
    fontSize: 14,
    color: THEME.secondaryText,
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});
