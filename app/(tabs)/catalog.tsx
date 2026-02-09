import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useCatalogStore } from '../../src/store/catalogStore';
import { ProductCard } from '../../src/components/ProductCard';
import { CategoryChips } from '../../src/components/CategoryChips';
import { Input } from '../../src/components/ui/Input';
import { theme } from '../../src/theme';

const { width } = Dimensions.get('window');

const THEME = {
  bg: '#FAFAFA',
  text: '#000000',
  secondaryText: '#666666',
};

export default function CatalogScreen() {
  const router = useRouter();
  const {
    filteredProducts, searchQuery, selectedStyle, loading,
    fetchProducts, search, setStyle,
  } = useCatalogStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Каталог</Text>
        <Text style={styles.count}>{filteredProducts.length} товаров</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Input
          value={searchQuery}
          onChangeText={search}
          placeholder="Поиск товаров..."
          icon="search-outline"
        />
      </View>

      {/* Category Chips */}
      <View style={styles.chipsContainer}>
        <CategoryChips selected={selectedStyle} onSelect={setStyle} />
      </View>

      {/* Product Grid */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.gridContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => router.push(`/product/${item.id}`)}
            onTryOn={() => router.push(`/product/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>
              {loading ? 'Загрузка...' : 'Ничего не найдено'}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.bg,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: THEME.text,
  },
  count: {
    fontSize: 14,
    color: THEME.secondaryText,
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  chipsContainer: {
    paddingHorizontal: 16,
  },
  gridContent: {
    paddingHorizontal: 16,
    paddingBottom: 120,
    gap: 12,
  },
  gridRow: {
    justifyContent: 'space-between',
  },
  empty: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: THEME.secondaryText,
  },
});
