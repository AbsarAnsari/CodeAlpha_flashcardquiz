import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { CustomButton } from '@/components/CustomButton';
import { useTheme } from '@/hooks/use-theme';
import { validateFlashcard } from '@/utils/validation';

export function FlashcardForm({
  initialQuestion = '',
  initialAnswer = '',
  submitLabel,
  loading,
  error,
  onSubmit,
}: {
  initialQuestion?: string;
  initialAnswer?: string;
  submitLabel: string;
  loading: boolean;
  error: string | null;
  onSubmit: (question: string, answer: string) => Promise<void>;
}) {
  const theme = useTheme();
  const [question, setQuestion] = useState(initialQuestion);
  const [answer, setAnswer] = useState(initialAnswer);
  const [validationErrors, setValidationErrors] = useState<{ question?: string; answer?: string }>({});

  async function submit() {
    const errors = validateFlashcard({ question, answer });
    setValidationErrors(errors);
    if (Object.keys(errors).length) {
      return;
    }
    await onSubmit(question.trim(), answer.trim());
  }

  const inputStyle = [
    styles.input,
    { color: theme.text, backgroundColor: theme.surface, borderColor: theme.border },
  ];

  return (
    <View style={styles.form}>
      <View style={styles.field}>
        <Text style={[styles.label, { color: theme.text }]}>Question</Text>
        <TextInput
          accessibilityLabel="Flashcard question"
          autoCapitalize="sentences"
          autoCorrect
          editable={!loading}
          multiline
          onChangeText={setQuestion}
          placeholder="What would you like to remember?"
          placeholderTextColor={theme.muted}
          returnKeyType="next"
          style={[inputStyle, styles.questionInput]}
          textAlignVertical="top"
          value={question}
        />
        {validationErrors.question ? (
          <Text style={[styles.feedback, { color: theme.danger }]}>{validationErrors.question}</Text>
        ) : null}
      </View>

      <View style={styles.field}>
        <Text style={[styles.label, { color: theme.text }]}>Answer</Text>
        <TextInput
          accessibilityLabel="Flashcard answer"
          autoCapitalize="sentences"
          autoCorrect
          editable={!loading}
          multiline
          onChangeText={setAnswer}
          placeholder="Write a clear, memorable answer."
          placeholderTextColor={theme.muted}
          style={[inputStyle, styles.answerInput]}
          textAlignVertical="top"
          value={answer}
        />
        {validationErrors.answer ? (
          <Text style={[styles.feedback, { color: theme.danger }]}>{validationErrors.answer}</Text>
        ) : null}
      </View>

      {error ? <Text style={[styles.feedback, { color: theme.danger }]}>{error}</Text> : null}
      <CustomButton title={submitLabel} onPress={() => void submit()} loading={loading} icon="check" />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: 22 },
  field: { gap: 9 },
  label: { fontSize: 14, fontWeight: '700' },
  input: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingTop: 14,
    fontSize: 15,
    lineHeight: 22,
  },
  questionInput: { minHeight: 118 },
  answerInput: { minHeight: 168 },
  feedback: { fontSize: 13, lineHeight: 18 },
});
