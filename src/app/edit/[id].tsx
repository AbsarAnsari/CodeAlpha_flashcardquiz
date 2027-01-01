import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform } from 'react-native';

import { EmptyState } from '@/components/EmptyState';
import { FlashcardForm } from '@/components/FlashcardForm';
import { Header } from '@/components/Header';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Screen } from '@/components/Screen';
import { useFlashcards } from '@/hooks/useFlashcards';

export default function EditFlashcardScreen() {
  const { id: routeId } = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(routeId) ? routeId[0] : routeId;
  const { flashcards, loading, error, update } = useFlashcards();
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const flashcard = flashcards.find((item) => item.id === id);

  if (loading) {
    return <LoadingScreen message="Opening your flashcard…" />;
  }

  if (!flashcard) {
    return (
      <Screen>
        <Header title="Edit flashcard" subtitle="Update your question and answer" back />
        <EmptyState
          title="Flashcard not found"
          description={error ?? 'This card may have been removed from your library.'}
          icon="study"
          actionLabel="Back to my cards"
          onAction={() => router.replace('/manage')}
        />
      </Screen>
    );
  }

  const flashcardToEdit = flashcard;

  async function handleSubmit(question: string, answer: string) {
    setSaving(true);
    setSubmitError(null);
    try {
      await update(flashcardToEdit.id, question, answer);
      Alert.alert('Flashcard updated', 'Your changes have been saved.', [
        { text: 'Done', onPress: () => router.back() },
      ]);
    } catch (updateError) {
      setSubmitError(updateError instanceof Error ? updateError.message : 'The flashcard could not be updated.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Header title="Edit flashcard" subtitle="Make this card work better for you" back />
        <FlashcardForm
          key={flashcardToEdit.id}
          initialQuestion={flashcardToEdit.question}
          initialAnswer={flashcardToEdit.answer}
          submitLabel="Update flashcard"
          loading={saving}
          error={submitError ?? error}
          onSubmit={handleSubmit}
        />
      </KeyboardAvoidingView>
    </Screen>
  );
}
