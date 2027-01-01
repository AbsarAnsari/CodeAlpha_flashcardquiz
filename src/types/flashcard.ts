import type { Timestamp } from '@react-native-firebase/firestore';

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}
