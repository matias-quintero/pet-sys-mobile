import { Pressable, StyleSheet, View } from 'react-native';
import { DrawerActions, useNavigation } from '@react-navigation/native';

export function MenuButton() {
  const navigation = useNavigation();

  return (
    <Pressable
      onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      hitSlop={12}
      style={styles.button}
      accessibilityRole="button"
      accessibilityLabel="Abrir menú"
    >
      {[0, 1, 2].map((i) => <View key={i} style={styles.bar} />)}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { gap: 4, paddingVertical: 4, paddingRight: 8 },
  bar: { width: 22, height: 2, borderRadius: 1, backgroundColor: '#27374D' },
});