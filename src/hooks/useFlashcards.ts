import { useCallback, useEffect, useState } from 'react';

import { useAuth } from '@/hooks/useAuth';
import {
  createFlashcard as createFlashcardRecord,
  deleteFlashcard as deleteFlashcardRecord,
  subscribeToFlashcards,
  updateFlashcard as updateFlashcardRecord,
} from '@/services/flashcardService';
import type { Flashcard } from '@/types/flashcard';

function requireUserId(userId: string | undefined): string {
  if (!userId) {
    throw new Error('Wait for anonymous sign-in to finish before changing flashcards.');
  }
  return userId;
}

export function useFlashcards() {
  const { user, loading: authLoading, error: authError } = useAuth();
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) {
      return;
    }

    if (!user) {
      setFlashcards([]);
      setError(authError ?? 'Anonymous authentication is unavailable.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    return subscribeToFlashcards(
      user.uid,
      (nextFlashcards) => {
        setFlashcards(nextFlashcards);
        setLoading(false);
      },
      (listenerError) => {
        setError(listenerError.message);
        setLoading(false);
      },
    );
  }, [authError, authLoading, user]);

  const create = useCallback(
    (question: string, answer: string) =>
      createFlashcardRecord(requireUserId(user?.uid), question, answer),
    [user?.uid],
  );
  const update = useCallback(
    (id: string, question: string, answer: string) =>
      updateFlashcardRecord(requireUserId(user?.uid), id, question, answer),
    [user?.uid],
  );
  const remove = useCallback(
    (id: string) => deleteFlashcardRecord(requireUserId(user?.uid), id),
    [user?.uid],
  );

  return { flashcards, loading: loading || authLoading, error, create, update, remove };
}
