import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Palette } from '@/constants/theme';

interface Props {
  isLoading: boolean;
  error: string;
  isEmpty: boolean;
  loadingLabel: string;
  emptyLabel: string;
  onRetry?: () => void;
}

export function ListState({ isLoading, error, isEmpty, loadingLabel, emptyLabel, onRetry }: Props) {
  if (isLoading) {
    return (
      <View style={styles.box} accessibilityRole="progressbar">
        <ActivityIndicator />
        <ThemedText type="small" themeColor="textSecondary">{loadingLabel}</ThemedText>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.box}>
        <ThemedText type="small" style={styles.error}>{error}</ThemedText>
        {onRetry && (
          <Pressable onPress={onRetry} style={styles.retry} accessibilityRole="button">
            <ThemedText type="smallBold">Reintentar</ThemedText>
          </Pressable>
        )}
      </View>
    );
  }

  if (isEmpty) {
    return (
      <View style={styles.box}>
        <ThemedText type="small" themeColor="textSecondary" style={{ textAlign: 'center' }}>{emptyLabel}</ThemedText>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  box: { minHeight: 200, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  error: { color: Palette.destructive, textAlign: 'center' },
  retry: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, borderWidth: 1, borderColor: Palette.border, backgroundColor: Palette.card },
});