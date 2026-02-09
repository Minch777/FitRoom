import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Size } from '../types/domain';
import { theme } from '../theme';

interface SizeSelectorProps {
  sizes: Size[];
  selected: Size | null;
  onSelect: (size: Size) => void;
  recommendedSize?: Size;
}

export const SizeSelector: React.FC<SizeSelectorProps> = ({ sizes, selected, onSelect, recommendedSize }) => {
  return (
    <View>
      <View style={styles.container}>
        {sizes.map((size) => (
          <TouchableOpacity
            key={size}
            style={[
              styles.sizeBtn,
              selected === size && styles.selectedBtn,
              recommendedSize === size && selected !== size && styles.recommendedBtn,
            ]}
            onPress={() => onSelect(size)}
            activeOpacity={0.7}
          >
            <Text style={[
              styles.sizeText,
              selected === size && styles.selectedText,
            ]}>
              {size}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {recommendedSize && (
        <Text style={styles.recommendation}>
          Рекомендуем: {recommendedSize}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  sizeBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedBtn: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  recommendedBtn: {
    borderColor: theme.colors.accent,
    borderWidth: 2,
  },
  sizeText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
  selectedText: {
    color: theme.colors.text.light,
  },
  recommendation: {
    marginTop: 8,
    fontSize: 12,
    color: theme.colors.accent,
    fontWeight: '500',
  },
});
