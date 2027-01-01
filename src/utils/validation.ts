export interface FlashcardInput {
  question: string;
  answer: string;
}

export interface FlashcardValidationErrors {
  question?: string;
  answer?: string;
}

export function validateFlashcard({ question, answer }: FlashcardInput): FlashcardValidationErrors {
  const errors: FlashcardValidationErrors = {};

  if (!question.trim()) {
    errors.question = 'Enter a question before saving.';
  }

  if (!answer.trim()) {
    errors.answer = 'Enter an answer before saving.';
  }

  return errors;
}
