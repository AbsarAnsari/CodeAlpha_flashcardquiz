import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

export function ProgressBar({ progress }: { progress: number }) {
  const theme = useTheme();
  const clampedProgress = Math.max(0, Math.min(progress, 1));

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clampedProgress * 100) }}
      style={[styles.track, { backgroundColor: theme.border }]}
    >
      <View style={[styles.fill, { backgroundColor: theme.primary, width: `${clampedProgress * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 7, overflow: 'hidden', borderRadius: 8 },
  fill: { height: '100%', borderRadius: 8 },
});
