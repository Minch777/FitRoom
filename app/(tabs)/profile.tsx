import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useUserStore } from '../../src/store/userStore';
import { theme } from '../../src/theme';

const THEME = {
  bg: '#FAFAFA',
  text: '#000000',
  secondaryText: '#666666',
  accent: '#CCFF00',
  border: '#E5E5E5',
  cardBg: '#FFFFFF',
};

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, fetchProfile } = useUserStore();

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!profile) {
    return (
      <View style={styles.loading}>
        <Text style={{ color: THEME.secondaryText }}>Загрузка...</Text>
      </View>
    );
  }

  const menuItems = [
    { icon: 'body-outline' as const, label: 'Мои замеры', subtitle: profile.measurements ? `${profile.measurements.height} см, ${profile.measurements.weight} кг` : 'Не указаны' },
    { icon: 'color-palette-outline' as const, label: 'Мой стиль', subtitle: profile.stylePreferences.join(', ') },
    { icon: 'receipt-outline' as const, label: 'История заказов', subtitle: '' },
    { icon: 'sparkles-outline' as const, label: 'AI Стилист', subtitle: 'Подберём образ' },
    { icon: 'settings-outline' as const, label: 'Настройки', subtitle: '' },
    { icon: 'help-circle-outline' as const, label: 'Помощь', subtitle: '' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Профиль</Text>

        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarContainer}>
            <Image
              source={require('../../assets/a2.png')}
              style={styles.avatarImage}
              resizeMode="contain"
            />
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{profile.name}</Text>
            <Text style={styles.userEmail}>{profile.email}</Text>
          </View>
        </View>

        {/* Style Tags */}
        <View style={styles.styleTags}>
          {profile.stylePreferences.map((style) => (
            <View key={style} style={styles.styleTag}>
              <Text style={styles.styleTagText}>{style}</Text>
            </View>
          ))}
        </View>

        {/* Measurements Card */}
        {profile.measurements && (
          <View style={styles.measureCard}>
            <View style={styles.measureHeader}>
              <Text style={styles.measureTitle}>Мои замеры</Text>
              <TouchableOpacity activeOpacity={0.7}>
                <Ionicons name="create-outline" size={18} color={THEME.secondaryText} />
              </TouchableOpacity>
            </View>
            <View style={styles.measureGrid}>
              <View style={styles.measureItem}>
                <Text style={styles.measureLabel}>РОСТ</Text>
                <Text style={styles.measureValue}>{profile.measurements.height} см</Text>
              </View>
              <View style={styles.measureItem}>
                <Text style={styles.measureLabel}>ВЕС</Text>
                <Text style={styles.measureValue}>{profile.measurements.weight} кг</Text>
              </View>
              <View style={styles.measureItem}>
                <Text style={styles.measureLabel}>ГРУДЬ</Text>
                <Text style={styles.measureValue}>{profile.measurements.chest} см</Text>
              </View>
              <View style={styles.measureItem}>
                <Text style={styles.measureLabel}>ТАЛИЯ</Text>
                <Text style={styles.measureValue}>{profile.measurements.waist} см</Text>
              </View>
              <View style={styles.measureItem}>
                <Text style={styles.measureLabel}>БЁДРА</Text>
                <Text style={styles.measureValue}>{profile.measurements.hips} см</Text>
              </View>
              <View style={styles.measureItem}>
                <Text style={styles.measureLabel}>ОБУВЬ</Text>
                <Text style={styles.measureValue}>{profile.measurements.shoeSize}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Menu */}
        <View style={styles.menu}>
          {menuItems.map((item, i) => (
            <TouchableOpacity key={i} style={styles.menuItem} activeOpacity={0.7}>
              <View style={styles.menuIconContainer}>
                <Ionicons name={item.icon} size={20} color={THEME.text} />
              </View>
              <View style={styles.menuTextContainer}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                {item.subtitle ? (
                  <Text style={styles.menuSubtitle} numberOfLines={1}>{item.subtitle}</Text>
                ) : null}
              </View>
              <Ionicons name="chevron-forward" size={18} color={THEME.secondaryText} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.bg,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: THEME.bg,
  },
  scrollContent: {
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 120,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: THEME.text,
    marginBottom: 20,
  },
  // Avatar
  avatarSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '200%',
  },
  userInfo: {},
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: THEME.text,
  },
  userEmail: {
    fontSize: 14,
    color: THEME.secondaryText,
    marginTop: 2,
  },
  // Style Tags
  styleTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  styleTag: {
    backgroundColor: THEME.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  styleTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.text,
    textTransform: 'capitalize',
  },
  // Measurements Card
  measureCard: {
    backgroundColor: THEME.cardBg,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: THEME.border,
    marginBottom: 24,
  },
  measureHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  measureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: THEME.text,
  },
  measureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  measureItem: {
    width: '30%',
  },
  measureLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: THEME.secondaryText,
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  measureValue: {
    fontSize: 16,
    fontWeight: '500',
    color: THEME.text,
  },
  // Menu
  menu: {
    gap: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.cardBg,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: THEME.border,
    marginBottom: 8,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: THEME.text,
  },
  menuSubtitle: {
    fontSize: 12,
    color: THEME.secondaryText,
    marginTop: 2,
  },
});
