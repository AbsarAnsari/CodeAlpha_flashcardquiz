import { StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

export function ErrorNotice({ message }: { message: string }) {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.surface, borderColor: theme.danger }]}>
      <Text style={[styles.title, { color: theme.danger }]}>Something went wrong</Text>
      <Text style={[styles.message, { color: theme.text }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, gap: 5, borderRadius: 16, borderWidth: 1 },
  title: { fontSize: 14, fontWeight: '700' },
  message: { fontSize: 13, lineHeight: 19 },
});
