import { StyleSheet, Text, View } from 'react-native';

import { CustomButton } from '@/components/CustomButton';
import { Icon, type IconName } from '@/components/Icon';
import { useTheme } from '@/hooks/use-theme';

export function EmptyState({
  title,
  description,
  icon = 'study',
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  icon?: IconName;
  actionLabel?: string;
  onAction?: () => void;
}) {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={[styles.icon, { backgroundColor: theme.primarySoft }]}>
        <Icon name={icon} color={theme.primary} size={25} />
      </View>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.description, { color: theme.muted }]}>{description}</Text>
      {actionLabel && onAction ? <CustomButton title={actionLabel} onPress={onAction} icon="add" /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 22,
    paddingVertical: 28,
    borderWidth: 1,
    borderRadius: 24,
  },
  icon: { width: 56, height: 56, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: '700', textAlign: 'center' },
  description: { fontSize: 14, lineHeight: 21, textAlign: 'center', marginBottom: 4 },
});
