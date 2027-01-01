import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CustomButton } from '@/components/CustomButton';
import { EmptyState } from '@/components/EmptyState';
import { ErrorNotice } from '@/components/ErrorNotice';
import { Header } from '@/components/Header';
import { Icon } from '@/components/Icon';
import { LoadingScreen } from '@/components/LoadingScreen';
import { useFlashcards } from '@/hooks/useFlashcards';
import { useTheme } from '@/hooks/use-theme';
import type { Flashcard } from '@/types/flashcard';

export default function ManageFlashcardsScreen() {
  const theme = useTheme();
  const { flashcards, loading, error, remove } = useFlashcards();
  const [search, setSearch] = useState('');

  const filteredFlashcards = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();
    if (!searchTerm) {
      return flashcards;
    }
    return flashcards.filter(
      ({ question, answer }) =>
        question.toLowerCase().includes(searchTerm) || answer.toLowerCase().includes(searchTerm),
    );
  }, [flashcards, search]);

  function confirmDelete(flashcard: Flashcard) {
    Alert.alert('Delete flashcard?', 'This card will be removed from your library.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          void remove(flashcard.id).catch((deleteError: unknown) => {
            Alert.alert(
              'Could not delete card',
              deleteError instanceof Error ? deleteError.message : 'Please try again.',
            );
          });
        },
      },
    ]);
  }

  function renderFlashcard({ item }: { item: Flashcard }) {
    return (
      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <View style={styles.cardCopy}>
          <Text style={[styles.question, { color: theme.text }]} numberOfLines={2}>
            {item.question}
          </Text>
          <Text style={[styles.answer, { color: theme.muted }]} numberOfLines={2}>
            {item.answer}
          </Text>
        </View>
        <View style={styles.cardActions}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Edit ${item.question}`}
            hitSlop={6}
            onPress={() => router.push({ pathname: '/edit/[id]', params: { id: item.id } })}
            style={[styles.iconButton, { backgroundColor: theme.primarySoft }]}
          >
            <Icon name="edit" size={17} color={theme.primary} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Delete ${item.question}`}
            hitSlop={6}
            onPress={() => confirmDelete(item)}
            style={[styles.iconButton, { backgroundColor: `${theme.danger}18` }]}
          >
            <Icon name="delete" size={17} color={theme.danger} />
          </Pressable>
        </View>
      </View>
    );
  }

  const emptyList = () => (
    <EmptyState
      title={error ? 'Could not load flashcards' : search.trim() ? 'No matching flashcards' : 'No flashcards yet'}
      description={
        error
          ? 'Your flashcards could not be loaded. Check your connection and try again.'
          : search.trim()
            ? 'Try a different search or clear the field to see your whole library.'
            : 'Add your first question and answer to start building your study library.'
      }
      icon={search.trim() ? 'search' : 'study'}
      actionLabel={!error && !search.trim() ? 'Add a flashcard' : undefined}
      onAction={!error && !search.trim() ? () => router.push('/add') : undefined}
    />
  );

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={[styles.safeArea, { backgroundColor: theme.background }]}>
      <View style={styles.container}>
        <Header title="Your flashcards" subtitle={`${flashcards.length} cards in your library`} back />
        <View style={[styles.searchBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Icon name="search" size={18} color={theme.muted} />
          <TextInput
            accessibilityLabel="Search flashcards"
            onChangeText={setSearch}
            placeholder="Search your cards"
            placeholderTextColor={theme.muted}
            returnKeyType="search"
            style={[styles.searchInput, { color: theme.text }]}
            value={search}
          />
        </View>
        <CustomButton title="Add flashcard" onPress={() => router.push('/add')} icon="add" />
        {error ? <View style={styles.error}><ErrorNotice message={error} /></View> : null}
        {loading ? (
          <LoadingScreen message="Loading your flashcards…" />
        ) : (
          <FlatList
            data={filteredFlashcards}
            keyExtractor={(item) => item.id}
            renderItem={renderFlashcard}
            ListEmptyComponent={emptyList}
            contentContainerStyle={[
              styles.listContent,
              filteredFlashcards.length === 0 ? styles.emptyContent : undefined,
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 660,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 12,
  },
  searchBox: {
    minHeight: 50,
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  searchInput: { flex: 1, height: 48, fontSize: 14 },
  error: { marginTop: 12 },
  listContent: { gap: 11, paddingTop: 16, paddingBottom: 28 },
  emptyContent: { flexGrow: 1, justifyContent: 'center' },
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardCopy: { flex: 1, gap: 5 },
  question: { fontSize: 15, lineHeight: 21, fontWeight: '700' },
  answer: { fontSize: 13, lineHeight: 19 },
  cardActions: { flexDirection: 'row', gap: 8 },
  iconButton: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
