import { useEffect, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
  type DrawerContentComponentProps,
} from '@react-navigation/drawer';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAuth } from '@/contexts/AuthenticationContext';
import { handleGetCurrentUser } from '@/services/auth/authService';
import { initials } from '@/utils/initials';

export function DrawerContent(props: DrawerContentComponentProps) {
  const { handleUserLogout } = useAuth();
  const insets = useSafeAreaInsets();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    handleGetCurrentUser()
      .then((user) => setUserName(user.fullName ?? ''))
      .catch(() => {});
  }, []);

  const logout = async () => {
    try {
      await handleUserLogout();
    } catch {
      Alert.alert('Error', 'No se pudo cerrar sesión. Probá de nuevo.');
    }
  };

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props}>
        <View style={styles.brand}>
          <Image source={require('@/assets/images/4patas-logo-azul.png')} style={styles.logo} />
          <View>
            <Text style={styles.brandName}>4 Patas</Text>
            <Text style={styles.brandSub}>Clínica veterinaria</Text>
          </View>
        </View>

        <DrawerItemList {...props} />
      </DrawerContentScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <View style={styles.separator} />
        <View style={styles.user}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials(userName)}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.userName} numberOfLines={1}>{userName}</Text>
            <Text style={styles.userRole}>Cliente</Text>
          </View>
        </View>
        <Pressable
          onPress={logout}
          style={({ pressed }) => [styles.logout, pressed && { opacity: 0.6 }]}
          accessibilityRole="button"
        >
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#27374D' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingBottom: 20, paddingTop: 8 },
  logo: { width: 44, height: 44, borderRadius: 8, backgroundColor: '#fff' },
  brandName: { color: '#DDE6ED', fontSize: 16, fontWeight: '600' },
  brandSub: { color: 'rgba(221, 230, 237, 0.6)', fontSize: 12 },
  footer: { paddingHorizontal: 16 },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: 'rgba(221, 230, 237, 0.2)', marginBottom: 12 },
  user: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  avatar: { width: 36, height: 36, borderRadius: 8, backgroundColor: '#DDE6ED', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#27374D', fontSize: 12, fontWeight: '600' },
  userName: { color: '#DDE6ED', fontSize: 14, fontWeight: '500' },
  userRole: { color: 'rgba(221, 230, 237, 0.6)', fontSize: 12 },
  logout: { paddingVertical: 12, paddingHorizontal: 12, borderRadius: 10, backgroundColor: 'rgba(255, 255, 255, 0.08)' },
  logoutText: { color: '#FF8A80', fontSize: 15, fontWeight: '600' },
});