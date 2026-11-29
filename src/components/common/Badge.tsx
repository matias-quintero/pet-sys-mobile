import { StyleSheet, Text, View } from 'react-native';
import { Palette } from '@/constants/theme';

interface Props {
  label: string;
  variant?: 'secondary' | 'outline';
}

export function Badge({ label, variant = 'outline' }: Props) {
  const isSecondary = variant === 'secondary';

  return (
    <View style={[styles.badge, isSecondary ? styles.secondary : styles.outline]}>
      <Text style={[styles.text, { color: isSecondary ? Palette.primary : Palette.secondary }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2, borderWidth: 1 },
  secondary: { backgroundColor: Palette.muted, borderColor: Palette.muted },
  outline: { borderColor: Palette.border },
  text: { fontSize: 12, fontWeight: '500' },
});