import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Look, LookCollection } from '../../src/types/domain';
import { lookService } from '../../src/services/mocks';
import { LookCard } from '../../src/components/LookCard';
import { theme } from '../../src/theme';

const THEME = {
  bg: '#FAFAFA',
  text: '#000000',
  secondaryText: '#666666',
  accent: '#CCFF00',
  border: '#E5E5E5',
  cardBg: '#FFFFFF',
};

export default function LooksScreen() {
  const router = useRouter();
  const [outfitOfDay, setOutfitOfDay] = useState<Look | null>(null);
  const [collections, setCollections] = useState<LookCollection[]>([]);
  const [allLooks, setAllLooks] = useState<Look[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [ootd, cols, looks] = await Promise.all([
      lookService.getOutfitOfTheDay(),
      lookService.getCollections(),
      lookService.getLooks(),
    ]);
    setOutfitOfDay(ootd);
    setCollections(cols);
    setAllLooks(looks);
  };

  const formatPrice = (p: number) => p.toLocaleString('ru-RU') + ' \u20BD';

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Text style={styles.title}>Образы</Text>

        {/* Outfit of the Day */}
        {outfitOfDay && (
          <TouchableOpacity style={styles.ootdCard} activeOpacity={0.7}>
            <View style={styles.ootdBadge}>
              <Ionicons name="sparkles" size={12} color={THEME.text} />
              <Text style={styles.ootdBadgeText}>ОБРАЗ ДНЯ</Text>
            </View>
            <View style={styles.ootdContent}>
              <View style={styles.ootdInfo}>
                <Text style={styles.ootdName}>{outfitOfDay.name}</Text>
                <Text style={styles.ootdDesc}>{outfitOfDay.description}</Text>
                <Text style={styles.ootdPrice}>{formatPrice(outfitOfDay.totalPrice)}</Text>
              </View>
              <View style={styles.ootdPreview}>
                {outfitOfDay.items.slice(0, 3).map((item, i) => (
                  <View key={i} style={styles.ootdItemDot}>
                    <Ionicons name="shirt-outline" size={16} color={THEME.accent} />
                  </View>
                ))}
              </View>
            </View>
            <View style={styles.ootdAction}>
              <Text style={styles.ootdActionText}>Примерить</Text>
              <Ionicons name="arrow-forward" size={14} color={THEME.text} />
            </View>
          </TouchableOpacity>
        )}

        {/* Collections */}
        {collections.map((collection) => (
          <View key={collection.id} style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>{collection.title}</Text>
                <Text style={styles.sectionDesc}>{collection.description}</Text>
              </View>
            </View>
            <FlatList
              data={collection.looks}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
              renderItem={({ item }) => (
                <LookCard
                  look={item}
                  onPress={() => {}}
                  width={220}
                />
              )}
            />
          </View>
        ))}

        {/* All Looks */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Все образы</Text>
          <FlatList
            data={allLooks}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
            renderItem={({ item }) => (
              <LookCard look={item} onPress={() => {}} width={220} />
            )}
          />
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
  scrollContent: {
    paddingTop: 60,
    paddingBottom: 120,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: THEME.text,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  // Outfit of the Day
  ootdCard: {
    marginHorizontal: 16,
    backgroundColor: THEME.cardBg,
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: THEME.accent,
    marginBottom: 24,
  },
  ootdBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: THEME.accent,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 12,
  },
  ootdBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: THEME.text,
    letterSpacing: 0.5,
  },
  ootdContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  ootdInfo: {
    flex: 1,
  },
  ootdName: {
    fontSize: 18,
    fontWeight: '700',
    color: THEME.text,
    marginBottom: 4,
  },
  ootdDesc: {
    fontSize: 13,
    color: THEME.secondaryText,
    marginBottom: 8,
  },
  ootdPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: THEME.text,
  },
  ootdPreview: {
    flexDirection: 'column',
    gap: 6,
    alignItems: 'center',
  },
  ootdItemDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(204, 255, 0, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: THEME.accent,
  },
  ootdAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ootdActionText: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.text,
  },
  // Sections
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: THEME.text,
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  sectionDesc: {
    fontSize: 13,
    color: THEME.secondaryText,
  },
  horizontalList: {
    paddingHorizontal: 16,
    gap: 12,
  },
});
