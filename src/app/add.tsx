import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform } from 'react-native';

import { FlashcardForm } from '@/components/FlashcardForm';
import { Header } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { useFlashcards } from '@/hooks/useFlashcards';

export default function AddFlashcardScreen() {
  const { create, error } = useFlashcards();
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  async function handleSubmit(question: string, answer: string) {
    setSaving(true);
    setSubmitError(null);
    try {
      await create(question, answer);
      Alert.alert('Flashcard saved', 'Your new card is ready to study.', [
        { text: 'Done', onPress: () => router.back() },
      ]);
    } catch (saveError) {
      setSubmitError(saveError instanceof Error ? saveError.message : 'The flashcard could not be saved.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Header title="New flashcard" subtitle="Capture something worth remembering" back />
        <FlashcardForm
          submitLabel="Save flashcard"
          loading={saving}
          error={submitError ?? error}
          onSubmit={handleSubmit}
        />
      </KeyboardAvoidingView>
    </Screen>
  );
}
