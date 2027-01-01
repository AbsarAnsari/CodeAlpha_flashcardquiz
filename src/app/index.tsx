import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { CustomButton } from '@/components/CustomButton';
import { EmptyState } from '@/components/EmptyState';
import { ErrorNotice } from '@/components/ErrorNotice';
import { Header } from '@/components/Header';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Screen } from '@/components/Screen';
import { useFlashcards } from '@/hooks/useFlashcards';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const theme = useTheme();
  const { flashcards, loading, error } = useFlashcards();

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <Screen>
      <Header title="Flashcard Quiz" subtitle="Your personal learning space" />
      <View style={styles.welcome}>
        <Text style={[styles.eyebrow, { color: theme.primary }]}>A LITTLE PROGRESS, EVERY DAY</Text>
        <Text style={[styles.title, { color: theme.text }]}>Welcome back</Text>
        <Text style={[styles.description, { color: theme.muted }]}>
          Build a learning habit, one card at a time.
        </Text>
      </View>

      <View style={[styles.statCard, { backgroundColor: theme.primary }]}>
        <View>
          <Text style={styles.statLabel}>YOUR LIBRARY</Text>
          <Text style={styles.statCount}>{flashcards.length}</Text>
          <Text style={styles.statDescription}>
            {flashcards.length === 1 ? 'flashcard ready to review' : 'flashcards ready to review'}
          </Text>
        </View>
        <View style={styles.statMark}>
          <Text style={styles.statMarkText}>✦</Text>
        </View>
      </View>

      {error ? <ErrorNotice message={error} /> : null}

      {flashcards.length === 0 && !error ? (
        <EmptyState
          title="Start your first deck"
          description="Add a question and answer to create your first flashcard. Your study library will grow from there."
          icon="study"
        />
      ) : null}

      <View style={styles.actions}>
        <CustomButton
          title="Start studying"
          onPress={() => router.push('/study')}
          icon="study"
        />
        <CustomButton
          title="Manage flashcards"
          onPress={() => router.push('/manage')}
          icon="manage"
          variant="secondary"
        />
        <CustomButton
          title="Add new flashcard"
          onPress={() => router.push('/add')}
          icon="add"
          variant="outline"
        />
      </View>
      <Text style={[styles.footer, { color: theme.muted }]}>Small steps add up. Keep going.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  welcome: { gap: 7, marginBottom: 20 },
  eyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 1.4, marginBottom: 3 },
  title: { fontSize: 29, lineHeight: 35, fontWeight: '800' },
  description: { fontSize: 14, lineHeight: 21 },
  statCard: {
    minHeight: 142,
    borderRadius: 24,
    padding: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statLabel: { color: '#E8E6FF', fontSize: 11, fontWeight: '800', letterSpacing: 1.4 },
  statCount: { color: '#FFFFFF', fontSize: 36, lineHeight: 43, fontWeight: '800', marginTop: 4 },
  statDescription: { color: '#E8E6FF', fontSize: 13 },
  statMark: {
    width: 54,
    height: 54,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  statMarkText: { color: '#FFFFFF', fontSize: 30 },
  actions: { gap: 12, marginTop: 20 },
  footer: { textAlign: 'center', fontSize: 12, marginTop: 25 },
});
