import { useCallback, useEffect, useState } from 'react';
import { FlatList, Image, Pressable, RefreshControl, StyleSheet, View } from 'react-native';
import { Image as ExpoImage } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CardShadow, Palette } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Badge } from '@/components/common/Badge';
import { ListState } from '@/components/common/ListState';
import { toPet, type Pet } from '@/components/pets/petTypes';
import type { PetsStackParamList } from '@/navigation/types';
import { handleGetMyPets } from '@/services/pets/petService';
import { formatDate } from '@/utils/datetime';
import { errorMessage } from '@/utils/errors';
import { initials } from '@/utils/initials';

type Props = NativeStackScreenProps<PetsStackParamList, 'MyPets'>;

const activeFirst = (pets: Pet[]) =>
  [...pets].sort((a, b) => Number(a.isSuspended) - Number(b.isSuspended));

export default function MyPetsScreen({ navigation }: Props) {
  const [pets, setPets] = useState<Pet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadPets = useCallback(async () => {
    try {
      const response = await handleGetMyPets();
      setPets(activeFirst(response.map(toPet)));
      setError('');
    } catch (error) {
      setError(errorMessage(error, 'No se pudieron cargar tus mascotas. Intentá nuevamente.'));
    }
  }, []);

  useEffect(() => {
    void loadPets().finally(() => setIsLoading(false));
  }, [loadPets]);

  const retry = () => {
    setIsLoading(true);
    void loadPets().finally(() => setIsLoading(false));
  };

  const refresh = async () => {
    setIsRefreshing(true);
    await loadPets();
    setIsRefreshing(false);
  };

  return (
    <ThemedView style={{ flex: 1 }}>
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
          <ThemedText type="subtitle">Mis mascotas</ThemedText>
        </View>
      </SafeAreaView>
      <FlatList
        data={isLoading || error ? [] : pets}
        keyExtractor={(pet) => String(pet.id)}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={refresh} />}
        ListEmptyComponent={
          <ListState
            isLoading={isLoading}
            error={error}
            isEmpty={pets.length === 0}
            loadingLabel="Cargando mascotas..."
            emptyLabel="Todavía no tenés mascotas registradas. Pedile a la veterinaria que las cargue."
            onRetry={retry}
          />
        }
        renderItem={({ item: pet }) => (
          <Pressable
            onPress={() => navigation.navigate('PetDetail', { petId: pet.id, petName: pet.name })}
            style={({ pressed }) => [styles.card, pressed && { opacity: 0.7 }]}
            accessibilityRole="button"
            accessibilityLabel={`Ver ${pet.name}`}
          >
            <View style={[styles.avatar, pet.isSuspended && styles.avatarMuted]}>
              {pet.imageUrl ? (
                <ExpoImage source={pet.imageUrl} style={styles.avatarImage} contentFit="cover" />
              ) : (
                <ThemedText style={[styles.avatarText, pet.isSuspended && { color: Palette.secondary }]}>{initials(pet.name)}</ThemedText>
              )}
            </View>
            <View style={{ flex: 1, gap: 2 }}>
              <View style={styles.row}>
                <ThemedText type="smallBold" style={{ fontSize: 16 }}>{pet.name}</ThemedText>
                {pet.isSuspended && <Badge label="Suspendida" />}
              </View>
              <ThemedText type="small" themeColor="textSecondary">
                {[pet.species, pet.breed].filter(Boolean).join(' · ')}
              </ThemedText>
              {pet.birthDate ? (
                <ThemedText type="small" themeColor="textSecondary">
                  Nacimiento: {formatDate(pet.birthDate)}
                </ThemedText>
              ) : null}
            </View>
          </Pressable>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'flex-start', paddingHorizontal: 16, paddingVertical: 10 },
  brand: { width: '100%', alignItems: 'center', marginBottom: 16 },
  logo: { width: 150, height: 76 },
  list: { padding: 16, gap: 12, flexGrow: 1 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 14, backgroundColor: Palette.card, ...CardShadow },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: Palette.primary, alignItems: 'center', justifyContent: 'center' },
  avatarImage: { ...StyleSheet.absoluteFill, borderRadius: 24 },
  avatarMuted: { backgroundColor: Palette.muted },
  avatarText: { color: Palette.primaryForeground, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
});
