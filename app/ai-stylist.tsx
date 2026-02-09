import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Look, AIStylistRequest } from '../src/types/domain';
import { lookService } from '../src/services/mocks';
import { LookCard } from '../src/components/LookCard';
import { theme } from '../src/theme';

const THEME = {
  bg: '#FAFAFA',
  text: '#000000',
  secondaryText: '#666666',
  accent: '#CCFF00',
  border: '#E5E5E5',
  cardBg: '#FFFFFF',
};

const OCCASIONS = [
  { key: 'date' as const, label: 'Свидание', icon: 'heart-outline' as const },
  { key: 'business' as const, label: 'Деловая встреча', icon: 'briefcase-outline' as const },
  { key: 'casual' as const, label: 'Прогулка', icon: 'walk-outline' as const },
  { key: 'party' as const, label: 'Вечеринка', icon: 'musical-notes-outline' as const },
  { key: 'sport' as const, label: 'Спорт', icon: 'fitness-outline' as const },
];

const SEASONS = [
  { key: 'spring' as const, label: 'Весна' },
  { key: 'summer' as const, label: 'Лето' },
  { key: 'autumn' as const, label: 'Осень' },
  { key: 'winter' as const, label: 'Зима' },
];

const BUDGETS = [
  { min: 0, max: 15000, label: 'до 15 000 \u20BD' },
  { min: 15000, max: 30000, label: '15 - 30 000 \u20BD' },
  { min: 30000, max: 60000, label: '30 - 60 000 \u20BD' },
  { min: 60000, max: 999999, label: 'от 60 000 \u20BD' },
];

export default function AIStylistScreen() {
  const router = useRouter();
  const [occasion, setOccasion] = useState<AIStylistRequest['occasion'] | null>(null);
  const [season, setSeason] = useState<AIStylistRequest['season'] | null>(null);
  const [budgetIndex, setBudgetIndex] = useState<number | null>(null);
  const [results, setResults] = useState<Look[]>([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!occasion || !season || budgetIndex === null) return;
    setLoading(true);
    const budget = BUDGETS[budgetIndex];
    const looks = await lookService.getAISuggestions({
      occasion, season,
      budgetMin: budget.min, budgetMax: budget.max,
    });
    setResults(looks);
    setLoading(false);
  };

  const canGenerate = occasion && season && budgetIndex !== null;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={22} color={THEME.text} />
        </TouchableOpacity>
        <Text style={styles.title}>AI Стилист</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Occasion */}
        <Text style={styles.sectionTitle}>Повод</Text>
        <View style={styles.optionGrid}>
          {OCCASIONS.map((o) => (
            <TouchableOpacity
              key={o.key}
              style={[styles.optionCard, occasion === o.key && styles.optionCardActive]}
              onPress={() => setOccasion(o.key)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={o.icon}
                size={24}
                color={occasion === o.key ? THEME.text : THEME.secondaryText}
              />
              <Text style={[styles.optionLabel, occasion === o.key && styles.optionLabelActive]}>
                {o.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Season */}
        <Text style={styles.sectionTitle}>Сезон</Text>
        <View style={styles.chipRow}>
          {SEASONS.map((s) => (
            <TouchableOpacity
              key={s.key}
              style={[styles.chip, season === s.key && styles.chipActive]}
              onPress={() => setSeason(s.key)}
              activeOpacity={0.7}
            >
              <Text style={[styles.chipText, season === s.key && styles.chipTextActive]}>
                {s.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Budget */}
        <Text style={styles.sectionTitle}>Бюджет</Text>
        <View style={styles.chipRow}>
          {BUDGETS.map((b, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.chip, budgetIndex === i && styles.chipActive]}
              onPress={() => setBudgetIndex(i)}
              activeOpacity={0.7}
            >
              <Text style={[styles.chipText, budgetIndex === i && styles.chipTextActive]}>
                {b.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Generate Button */}
        <TouchableOpacity
          style={[styles.generateBtn, !canGenerate && styles.generateBtnDisabled]}
          onPress={handleGenerate}
          disabled={!canGenerate || loading}
          activeOpacity={0.7}
        >
          <Ionicons name="sparkles" size={18} color={THEME.text} />
          <Text style={styles.generateBtnText}>
            {loading ? 'Подбираю...' : 'ПОДОБРАТЬ ОБРАЗ'}
          </Text>
        </TouchableOpacity>

        {/* Results */}
        {results.length > 0 && (
          <View style={styles.results}>
            <Text style={styles.resultsTitle}>Рекомендации для вас</Text>
            {results.map((look) => (
              <View key={look.id} style={styles.resultItem}>
                <LookCard look={look} onPress={() => {}} width={undefined} />
              </View>
            ))}
          </View>
        )}
      </ScrollView>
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
    paddingBottom: 12,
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
    paddingBottom: 60,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: THEME.text,
    marginTop: 20,
    marginBottom: 12,
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  optionCard: {
    width: '31%',
    aspectRatio: 1,
    backgroundColor: THEME.cardBg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: THEME.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  optionCardActive: {
    borderColor: THEME.accent,
    borderWidth: 2,
    backgroundColor: 'rgba(204, 255, 0, 0.06)',
  },
  optionLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: THEME.secondaryText,
    textAlign: 'center',
  },
  optionLabelActive: {
    color: THEME.text,
    fontWeight: '600',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: THEME.cardBg,
    borderWidth: 1,
    borderColor: THEME.border,
  },
  chipActive: {
    backgroundColor: THEME.text,
    borderColor: THEME.text,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
    color: THEME.secondaryText,
  },
  chipTextActive: {
    color: '#FFF',
    fontWeight: '600',
  },
  generateBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 56,
    backgroundColor: THEME.accent,
    borderRadius: 16,
    marginTop: 28,
  },
  generateBtnDisabled: {
    opacity: 0.4,
  },
  generateBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: THEME.text,
    letterSpacing: 0.5,
  },
  results: {
    marginTop: 28,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: THEME.text,
    marginBottom: 16,
  },
  resultItem: {
    marginBottom: 12,
  },
});
