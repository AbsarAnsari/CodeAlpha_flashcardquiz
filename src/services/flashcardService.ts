import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Unsubscribe,
} from '@react-native-firebase/firestore';

import { firestore } from '@/firebase/config';
import type { Flashcard } from '@/types/flashcard';

function flashcardsCollection(userId: string) {
  return collection(firestore, 'users', userId, 'flashcards');
}

export function subscribeToFlashcards(
  userId: string,
  onFlashcards: (flashcards: Flashcard[]) => void,
  onError: (error: Error) => void,
): Unsubscribe {
  const flashcardsQuery = query(flashcardsCollection(userId), orderBy('createdAt', 'desc'));
  return onSnapshot(
    flashcardsQuery,
    (snapshot) => {
      const flashcards = snapshot.docs.map((flashcardDocument) => {
        const data = flashcardDocument.data();
        return {
          id: flashcardDocument.id,
          question: data.question,
          answer: data.answer,
          createdAt: data.createdAt ?? null,
          updatedAt: data.updatedAt ?? null,
        };
      });
      onFlashcards(flashcards);
    },
    onError,
  );
}

export async function createFlashcard(userId: string, question: string, answer: string) {
  return addDoc(flashcardsCollection(userId), {
    question: question.trim(),
    answer: answer.trim(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateFlashcard(
  userId: string,
  flashcardId: string,
  question: string,
  answer: string,
) {
  await updateDoc(doc(firestore, 'users', userId, 'flashcards', flashcardId), {
    question: question.trim(),
    answer: answer.trim(),
    updatedAt: serverTimestamp(),
  });
}

export async function deleteFlashcard(userId: string, flashcardId: string) {
  await deleteDoc(doc(firestore, 'users', userId, 'flashcards', flashcardId));
}
