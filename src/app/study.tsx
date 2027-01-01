import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { ErrorNotice } from '@/components/ErrorNotice';
import { Flashcard } from '@/components/Flashcard';
import { Header } from '@/components/Header';
import { Icon } from '@/components/Icon';
import { LoadingScreen } from '@/components/LoadingScreen';
import { ProgressBar } from '@/components/ProgressBar';
import { Screen } from '@/components/Screen';
import { useTheme } from '@/hooks/use-theme';
import { useFlashcards } from '@/hooks/useFlashcards';

export default function StudyScreen() {
  const theme = useTheme();
  const { flashcards, loading, error } = useFlashcards();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealedCardId, setRevealedCardId] = useState<string | null>(null);
  const safeIndex = Math.min(currentIndex, Math.max(0, flashcards.length - 1));

  if (loading) {
    return <LoadingScreen message="Loading your study deck…" />;
  }

  if (flashcards.length === 0) {
    return (
      <Screen>
        <Header title="Study session" subtitle="Your focused learning time" back />
        {error ? <ErrorNotice message={error} /> : null}
        <EmptyState
          title={error ? 'Your deck is unavailable' : 'Your deck is empty'}
          description={
            error
              ? 'Check your connection and try again later.'
              : 'Add a few flashcards and come back when you’re ready to study.'
          }
          icon="study"
          actionLabel={error ? undefined : 'Add a flashcard'}
          onAction={error ? undefined : () => router.push('/add')}
        />
      </Screen>
    );
  }

  const currentCard = flashcards[safeIndex];
  const answerVisible = revealedCardId === currentCard.id;
  const goToCard = (nextIndex: number) => {
    setCurrentIndex(nextIndex);
    setRevealedCardId(null);
  };

  return (
    <Screen>
      <Header title="Study session" subtitle="Take it one card at a time" back />
      {error ? <ErrorNotice message={error} /> : null}
      <View style={styles.progressHeader}>
        <Text style={[styles.progressLabel, { color: theme.muted }]}>YOUR PROGRESS</Text>
        <Text style={[styles.counter, { color: theme.text }]}>
          {safeIndex + 1} <Text style={{ color: theme.muted }}>of {flashcards.length}</Text>
        </Text>
      </View>
      <ProgressBar progress={(safeIndex + 1) / flashcards.length} />
      <View style={styles.cardWrap}>
        <Flashcard
          question={currentCard.question}
          answer={currentCard.answer}
          answerVisible={answerVisible}
          onToggleAnswer={() =>
            setRevealedCardId((visibleCardId) => (visibleCardId === currentCard.id ? null : currentCard.id))
          }
        />
      </View>
      <View style={styles.navigation}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Previous flashcard"
          accessibilityState={{ disabled: safeIndex === 0 }}
          disabled={safeIndex === 0}
          onPress={() => goToCard(safeIndex - 1)}
          style={[
            styles.navButton,
            { backgroundColor: theme.surface, borderColor: theme.border, opacity: safeIndex === 0 ? 0.42 : 1 },
          ]}
        >
          <Icon name="back" color={theme.text} />
        </Pressable>
        <Text style={[styles.navigationText, { color: theme.muted }]}>
          {safeIndex === flashcards.length - 1 ? 'You’re at the end' : 'Keep your momentum'}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Next flashcard"
          accessibilityState={{ disabled: safeIndex === flashcards.length - 1 }}
          disabled={safeIndex === flashcards.length - 1}
          onPress={() => goToCard(safeIndex + 1)}
          style={[
            styles.navButton,
            {
              backgroundColor: theme.primary,
              borderColor: theme.primary,
              opacity: safeIndex === flashcards.length - 1 ? 0.42 : 1,
            },
          ]}
        >
          <Icon name="next" color="#FFFFFF" />
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  progressLabel: { fontSize: 11, fontWeight: '800', letterSpacing: 1.1 },
  counter: { fontSize: 14, fontWeight: '800' },
  cardWrap: { marginTop: 25 },
  navigation: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 24 },
  navButton: {
    height: 50,
    width: 50,
    borderWidth: 1,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navigationText: { flex: 1, fontSize: 12, textAlign: 'center' },
});
