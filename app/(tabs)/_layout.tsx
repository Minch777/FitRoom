import { Tabs } from 'expo-router';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../src/theme';
import { useCartStore } from '../../src/store/cartStore';

const TabButton = ({ name, focused, isCircle = false, label, onPress, badge }: any) => {
  if (isCircle) {
    return (
      <TouchableOpacity
        style={[styles.circleButton, focused && styles.activeCircleButton]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Ionicons name={name} size={24} color={focused ? '#FFF' : '#9CA3AF'} />
        {badge > 0 && (
          <View style={styles.badgeContainer}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity style={styles.pillItem} onPress={onPress} activeOpacity={0.7}>
      <Ionicons name={name} size={20} color={focused ? theme.colors.primary : '#D1D5DB'} />
      {label && (
        <Text style={[styles.pillLabel, focused && styles.activePillLabel]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

export default function TabsLayout() {
  const itemCount = useCartStore((s) => s.getItemCount());

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation }) => {
        const currentRoute = state.routes[state.index].name;

        return (
          <View style={styles.tabBarContainer}>
            {/* Left: Home / Try-On */}
            <View style={styles.leftGroup}>
              <TabButton
                name="body"
                focused={currentRoute === 'index'}
                isCircle
                onPress={() => navigation.navigate('index')}
              />
            </View>

            {/* Middle: Catalog, Looks, Favorites */}
            <View style={styles.middlePill}>
              <TabButton
                name="grid-outline"
                focused={currentRoute === 'catalog'}
                label="Каталог"
                onPress={() => navigation.navigate('catalog')}
              />
              <View style={styles.divider} />
              <TabButton
                name="sparkles-outline"
                focused={currentRoute === 'looks'}
                label="Образы"
                onPress={() => navigation.navigate('looks')}
              />
              <View style={styles.divider} />
              <TabButton
                name="heart-outline"
                focused={currentRoute === 'favorites'}
                label="Избранное"
                onPress={() => navigation.navigate('favorites')}
              />
            </View>

            {/* Right: Profile */}
            <View style={styles.rightGroup}>
              <TabButton
                name="person"
                focused={currentRoute === 'profile'}
                isCircle
                onPress={() => navigation.navigate('profile')}
              />
            </View>
          </View>
        );
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Примерка' }} />
      <Tabs.Screen name="catalog" options={{ title: 'Каталог' }} />
      <Tabs.Screen name="looks" options={{ title: 'Образы' }} />
      <Tabs.Screen name="favorites" options={{ title: 'Избранное' }} />
      <Tabs.Screen name="profile" options={{ title: 'Профиль' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  leftGroup: {},
  rightGroup: {},
  circleButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  activeCircleButton: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  badgeContainer: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: theme.colors.accent,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  middlePill: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    height: 64,
    borderRadius: 32,
    marginHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  pillItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    gap: 2,
  },
  pillLabel: {
    fontSize: 9,
    color: '#D1D5DB',
    fontWeight: '500',
  },
  activePillLabel: {
    color: theme.colors.primary,
    fontWeight: '700',
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: '#E5E7EB',
  },
});
