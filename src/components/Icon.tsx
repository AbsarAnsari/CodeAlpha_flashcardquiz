import { SymbolView, type SymbolViewProps } from 'expo-symbols';

const icons = {
  sparkles: { ios: 'sparkles', android: 'auto_awesome', web: 'auto_awesome' },
  study: { ios: 'square.stack.3d.up.fill', android: 'style', web: 'style' },
  add: { ios: 'plus', android: 'add', web: 'add' },
  manage: { ios: 'square.and.pencil', android: 'edit', web: 'edit' },
  back: { ios: 'arrow.left', android: 'arrow_back', web: 'arrow_back' },
  next: { ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  edit: { ios: 'pencil', android: 'edit', web: 'edit' },
  delete: { ios: 'trash', android: 'delete', web: 'delete' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  reset: { ios: 'arrow.clockwise', android: 'refresh', web: 'refresh' },
} satisfies Record<string, SymbolViewProps['name']>;

export type IconName = keyof typeof icons;

export function Icon({
  name,
  size = 20,
  color,
}: {
  name: IconName;
  size?: number;
  color: string;
}) {
  return <SymbolView name={icons[name]} size={size} tintColor={color} />;
}
