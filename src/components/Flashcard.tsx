import { useEffect, useRef } from 'react';
import { Animated, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CustomButton } from '@/components/CustomButton';
import { useTheme } from '@/hooks/use-theme';

export function Flashcard({
  question,
  answer,
  answerVisible,
  onToggleAnswer,
}: {
  question: string;
  answer: string;
  answerVisible: boolean;
  onToggleAnswer: () => void;
}) {
  const theme = useTheme();
  const flip = useRef(new Animated.Value(answerVisible ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(flip, {
      toValue: answerVisible ? 1 : 0,
      duration: 360,
      useNativeDriver: true,
    }).start();
  }, [answerVisible, flip]);

  const frontRotation = flip.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const backRotation = flip.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });

  return (
    <View
      accessibilityLabel={answerVisible ? `Answer: ${answer}` : `Question: ${question}`}
      style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}
    >
      <Animated.View
        accessibilityElementsHidden={answerVisible}
        importantForAccessibility={answerVisible ? 'no-hide-descendants' : 'yes'}
        style={[
          styles.face,
          {
            transform: [{ perspective: 1100 }, { rotateY: frontRotation }],
            backgroundColor: theme.surface,
          },
        ]}
      >
        <Text style={[styles.eyebrow, { color: theme.primary }]}>QUESTION</Text>
        <ScrollView
          style={styles.copyScroll}
          contentContainerStyle={styles.copyContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={[styles.copy, { color: theme.text }]}>{question}</Text>
        </ScrollView>
        <Text style={[styles.hint, { color: theme.muted }]}>Think it through, then reveal the answer.</Text>
        <CustomButton title="Show answer" onPress={onToggleAnswer} icon="study" />
      </Animated.View>

      <Animated.View
        accessibilityElementsHidden={!answerVisible}
        importantForAccessibility={answerVisible ? 'yes' : 'no-hide-descendants'}
        style={[
          styles.face,
          styles.backFace,
          {
            transform: [{ perspective: 1100 }, { rotateY: backRotation }],
            backgroundColor: theme.surface,
          },
        ]}
      >
        <Text style={[styles.eyebrow, { color: theme.primary }]}>ANSWER</Text>
        <ScrollView
          style={styles.copyScroll}
          contentContainerStyle={styles.copyContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={[styles.copy, { color: theme.text }]}>{answer}</Text>
        </ScrollView>
        <View style={styles.hintRow}>
          <View style={[styles.dot, { backgroundColor: theme.success }]} />
          <Text style={[styles.hint, { color: theme.muted }]}>You’ve got this one.</Text>
        </View>
        <CustomButton title="Hide answer" onPress={onToggleAnswer} variant="outline" />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 350,
    borderWidth: 1,
    borderRadius: 28,
    overflow: 'hidden',
    shadowColor: '#332DA0',
    shadowOpacity: 0.08,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 12 },
    elevation: 4,
  },
  face: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backfaceVisibility: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 26,
    gap: 18,
  },
  copyScroll: { width: '100%', flex: 1 },
  copyContent: { flexGrow: 1, justifyContent: 'center' },
  backFace: { position: 'absolute' },
  eyebrow: { fontSize: 12, fontWeight: '800', letterSpacing: 1.7 },
  copy: { fontSize: 25, lineHeight: 34, fontWeight: '700', textAlign: 'center' },
  hint: { fontSize: 13, lineHeight: 19, textAlign: 'center' },
  hintRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 7, height: 7, borderRadius: 4 },
});
