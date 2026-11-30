import { useCallback, useEffect, useState } from 'react';
import { Alert, Image, Modal, Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CardShadow, Palette } from '@/constants/theme';
import { ListState } from '@/components/common/ListState';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import type { IUserResponse } from '@/services/users/IUser';
import { handleGetCurrentUser } from '@/services/auth/authService';
import { errorMessage } from '@/utils/errors';
import { initials } from '@/utils/initials';
import { useAuth } from '@/contexts/AuthenticationContext';

export default function ProfileScreen() {
  const { handleUserLogout } = useAuth();
  const [user, setUser] = useState<IUserResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false);

  const loadUser = useCallback(async () => {
    try {
      setUser(await handleGetCurrentUser());
      setError('');
    } catch (requestError) {
      setError(errorMessage(requestError, 'No se pudieron cargar tus datos.'));
    }
  }, []);

  useEffect(() => {
    void loadUser().finally(() => setIsLoading(false));
  }, [loadUser]);

  const retry = () => {
    setIsLoading(true);
    void loadUser().finally(() => setIsLoading(false));
  };

  const refresh = async () => {
    setIsRefreshing(true);
    await loadUser();
    setIsRefreshing(false);
  };

  const name = user?.fullName?.trim() || 'Sin nombre';

  const confirmLogout = () => {
    setShowLogoutConfirmation(true);
  };

  const logout = () => {
    setShowLogoutConfirmation(false);
    void handleUserLogout().catch(() => {
      Alert.alert('Error', 'No se pudo cerrar sesión. Probá de nuevo.');
    });
  };

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView edges={['top']}>
        <View style={styles.header}>
          <View style={styles.brand}>
            <Image
              source={require('@/assets/images/4patas-logo-azul.png')}
              accessibilityLabel="4Patas"
              resizeMode="contain"
              style={styles.logo}
            />
          </View>
          <ThemedText type="subtitle">Mi cuenta</ThemedText>
        </View>
      </SafeAreaView>

      {user ? (
        <ScrollView
          contentContainerStyle={styles.content}
          refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={refresh} />}>
          <View style={styles.card}>
            <View style={styles.profileHeader}>
              <View style={styles.avatar}>
                <ThemedText style={styles.avatarText}>{initials(name)}</ThemedText>
              </View>
              <View style={styles.profileSummary}>
                <ThemedText type="subtitle" style={styles.name}>{name}</ThemedText>
              </View>
            </View>

            <View style={styles.separator} />
            <View style={styles.fields}>
              <ProfileField label="Correo" value={user.email} />
              <ProfileField label="Teléfono" value={user.phone} />
              <ProfileField label="DNI" value={user.dni} />
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={confirmLogout}
            style={({ pressed }) => [styles.logoutButton, pressed && styles.logoutPressed]}>
            <ThemedText style={styles.logoutText}>Cerrar sesión</ThemedText>
          </Pressable>
        </ScrollView>
      ) : (
        <ListState
          isLoading={isLoading}
          error={error}
          isEmpty
          loadingLabel="Cargando tus datos..."
          emptyLabel="No se encontraron tus datos."
          onRetry={retry}
        />
      )}
      <Modal
        visible={showLogoutConfirmation}
        transparent
        animationType="fade"
        onRequestClose={() => setShowLogoutConfirmation(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.confirmationCard}>
            <ThemedText type="subtitle" style={styles.confirmationTitle}>Cerrar sesión</ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.confirmationMessage}>
              ¿Querés cerrar tu sesión?
            </ThemedText>
            <View style={styles.confirmationActions}>
              <Pressable
                onPress={() => setShowLogoutConfirmation(false)}
                style={({ pressed }) => [styles.cancelButton, pressed && styles.cancelPressed]}>
                <ThemedText style={styles.cancelText}>Cancelar</ThemedText>
              </Pressable>
              <Pressable
                onPress={logout}
                style={({ pressed }) => [styles.confirmButton, pressed && styles.confirmPressed]}>
                <ThemedText style={styles.confirmText}>Cerrar sesión</ThemedText>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </ThemedView>
  );
}

function ProfileField({ label, value }: { label: string; value: string | null }) {
  return (
    <View style={styles.field}>
      <ThemedText type="small" themeColor="textSecondary">{label}</ThemedText>
      <ThemedText type="smallBold">{value?.trim() || 'Sin registrar'}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { paddingHorizontal: 16, paddingVertical: 10 },
  content: { padding: 16, paddingBottom: 40 },
  brand: { alignItems: 'center', marginBottom: 16 },
  logo: { width: 150, height: 76 },
  card: { gap: 16, padding: 20, borderRadius: 14, backgroundColor: Palette.card, ...CardShadow },
  profileHeader: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', backgroundColor: Palette.primary },
  avatarText: { color: Palette.primaryForeground, fontSize: 20, fontWeight: '600' },
  profileSummary: { flex: 1, gap: 4 },
  name: { fontSize: 24, lineHeight: 30 },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: Palette.border },
  fields: { gap: 16 },
  field: { gap: 4 },
  logoutButton: {
    marginTop: 12,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#C96A6A',
    backgroundColor: '#F7D9D6',
  },
  logoutPressed: { backgroundColor: '#EFC3C0' },
  logoutText: { color: '#A94442', fontSize: 16, fontWeight: '700' },
  modalOverlay: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: 'rgba(39, 55, 77, 0.45)' },
  confirmationCard: { width: '100%', maxWidth: 360, gap: 12, padding: 24, borderRadius: 18, backgroundColor: Palette.card, ...CardShadow },
  confirmationTitle: { color: Palette.primary },
  confirmationMessage: { lineHeight: 22 },
  confirmationActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 8 },
  cancelButton: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 10, borderWidth: 1, borderColor: Palette.border },
  cancelPressed: { backgroundColor: Palette.muted },
  cancelText: { color: Palette.primary, fontWeight: '600' },
  confirmButton: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 16, borderRadius: 10, backgroundColor: '#B85C5C' },
  confirmPressed: { backgroundColor: '#A94F4F' },
  confirmText: { color: '#FFFFFF', fontWeight: '700' },
});
