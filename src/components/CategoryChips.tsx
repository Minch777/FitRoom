import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { StyleCategory } from '../types/domain';
import { theme } from '../theme';

interface CategoryChipsProps {
  selected: StyleCategory;
  onSelect: (cat: StyleCategory) => void;
}

const CATEGORIES: { key: StyleCategory; label: string }[] = [
  { key: 'all', label: 'Все' },
  { key: 'casual', label: 'Casual' },
  { key: 'sport', label: 'Sport' },
  { key: 'evening', label: 'Evening' },
  { key: 'street', label: 'Street' },
  { key: 'business', label: 'Business' },
];

export const CategoryChips: React.FC<CategoryChipsProps> = ({ selected, onSelect }) => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
      {CATEGORIES.map((cat) => (
        <TouchableOpacity
          key={cat.key}
          style={[styles.chip, selected === cat.key && styles.chipActive]}
          onPress={() => onSelect(cat.key)}
          activeOpacity={0.7}
        >
          <Text style={[styles.chipText, selected === cat.key && styles.chipTextActive]}>
            {cat.label}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
    color: theme.colors.text.secondary,
  },
  chipTextActive: {
    color: theme.colors.text.light,
    fontWeight: '600',
  },
});
