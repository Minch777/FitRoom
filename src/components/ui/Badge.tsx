import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../theme';

interface BadgeProps {
  label: string;
  variant?: 'sale' | 'new' | 'accent' | 'default';
}

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'default' }) => {
  const bgColor = {
    sale: theme.colors.sale,
    new: theme.colors.primary,
    accent: theme.colors.accent,
    default: theme.colors.secondary,
  }[variant];

  const textColor = {
    sale: '#FFFFFF',
    new: '#FFFFFF',
    accent: theme.colors.text.primary,
    default: theme.colors.text.primary,
  }[variant];

  return (
    <View style={[styles.badge, { backgroundColor: bgColor }]}>
      <Text style={[styles.text, { color: textColor }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
