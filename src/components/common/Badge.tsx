import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';

export function Badge({ label }: { label: string }) {
  return (
    <View style={styles.badge}>
      <ThemedText type="small" themeColor="textSecondary" style={{ fontSize: 12 }}>{label}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { borderWidth: 1, borderColor: '#9DB2BF', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
});