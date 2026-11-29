import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Badge } from '@/components/common/Badge';
import { ListState } from '@/components/common/ListState';
import { toPet, type Pet } from '@/components/pets/petTypes';
import type { PetsStackParamList } from '@/navigation/types';
import { ApiError } from '@/services/apiClient';
import type { IConsultationResponse } from '@/services/consultation/IConsultation';
import { handleGetConsultationsByPet } from '@/services/consultation/consultationService';
import { handleGetByIdPet, handleGetPetImageUrl } from '@/services/pets/petService';
import { formatDate, hasDateTime } from '@/utils/datetime';
import { errorMessage } from '@/utils/errors';
import { initials } from '@/utils/initials';
import { formatPetAge } from '@/utils/pets';
import { CardShadow, Palette } from '@/constants/theme';


type Props = NativeStackScreenProps<PetsStackParamList, 'PetDetail'>;

export default function PetDetailScreen({ route, navigation }: Props) {
  const { petId } = route.params;
  const [reloadKey, setReloadKey] = useState(0);

  const [pet, setPet] = useState<Pet | null>(null);
  const [error, setError] = useState('');

  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const [consultations, setConsultations] = useState<IConsultationResponse[]>([]);
  const [consultationsLoading, setConsultationsLoading] = useState(true);
  const [consultationsError, setConsultationsError] = useState('');

  useEffect(() => {
    let active = true;
    setError('');
    handleGetByIdPet(String(petId))
      .then((response) => {
        if (!active) return;
        const loaded = toPet(response);
        setPet(loaded);
        navigation.setOptions({ title: loaded.name });
      })
      .catch((e) => active && setError(errorMessage(e, 'No se pudo cargar la mascota.')));
    return () => { active = false; };
  }, [petId, reloadKey, navigation]);

  useEffect(() => {
    const controller = new AbortController();
    handleGetPetImageUrl(String(petId), controller.signal)
      .then((url) => !controller.signal.aborted && setImageUrl(url))
      .catch((e: unknown) => {
        if (controller.signal.aborted) return;
        setIsImageLoading(false);
        if (!(e instanceof ApiError && e.status === 404)) setImageError(true);
      });
    return () => controller.abort();
  }, [petId]);

  useEffect(() => {
    let active = true;
    setConsultationsLoading(true);
    setConsultationsError('');
    handleGetConsultationsByPet(petId)
      .then((response) => active && setConsultations(response))
      .catch((e) => active && setConsultationsError(errorMessage(e, 'No se pudieron cargar las consultas.')))
      .finally(() => active && setConsultationsLoading(false));
    return () => { active = false; };
  }, [petId, reloadKey]);

  if (!pet) {
    return (
      <ThemedView style={{ flex: 1 }}>
        <ListState
          isLoading={!error}
          error={error}
          isEmpty={false}
          loadingLabel="Cargando mascota..."
          emptyLabel="No se encontró la mascota."
          onRetry={() => setReloadKey((k) => k + 1)}
        />
      </ThemedView>
    );
  }

  const visits = consultations
    .map((c) => ({ ...c, date: hasDateTime(c.date) ? c.date : '' }))
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);

  const fields = [
    { label: 'Especie', value: pet.species || 'Sin registrar' },
    { label: 'Raza', value: pet.breed || 'Sin registrar' },
    { label: 'Nacimiento', value: pet.birthDate ? formatDate(pet.birthDate) : 'Sin registrar' },
    { label: 'Edad', value: formatPetAge(pet.birthDate) },
  ];

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.photo}>
            {imageUrl && !imageError ? (
              <Image
                source={imageUrl}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                transition={200}
                onLoad={() => setIsImageLoading(false)}
                onError={() => { setIsImageLoading(false); setImageError(true); }}
                accessibilityLabel={`Foto de ${pet.name}`}
              />
            ) : null}
            {isImageLoading ? (
              <ActivityIndicator color={Palette.primaryForeground} />
            ) : (!imageUrl || imageError) && (
              <ThemedText style={styles.photoInitials}>{initials(pet.name)}</ThemedText>
            )}
          </View>
          {imageError && (
            <ThemedText type="small" themeColor="textSecondary" style={{ textAlign: 'center' }}>
              No se pudo cargar la foto.
            </ThemedText>
          )}

          <View style={styles.headerRow}>
            <ThemedText type="subtitle" style={{ fontSize: 26 }}>{pet.name}</ThemedText>
            <Badge
              label={pet.isSuspended ? 'Suspendida' : 'Activa'}
              variant={pet.isSuspended ? 'outline' : 'secondary'}
            />
          </View>

          <View style={styles.grid}>
            {fields.map(({ label, value }) => (
              <View key={label} style={styles.field}>
                <ThemedText type="small" themeColor="textSecondary">{label}</ThemedText>
                <ThemedText type="smallBold" style={{ fontSize: 15 }}>{value}</ThemedText>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.card, styles.historyCard]}>
          <View style={styles.sectionHeader}>
            <ThemedText type="smallBold" style={{ fontSize: 18 }}>Historial de consultas</ThemedText>
            {!consultationsLoading && !consultationsError && visits.length > 0 && (
              <Badge label={String(visits.length)} variant="secondary" />
            )}
          </View>

          {consultationsLoading || consultationsError || visits.length === 0 ? (
            <ListState
              isLoading={consultationsLoading}
              error={consultationsError}
              isEmpty={visits.length === 0}
              loadingLabel="Cargando consultas..."
              emptyLabel="Esta mascota todavía no tiene consultas."
              onRetry={() => setReloadKey((k) => k + 1)}
            />
          ) : (
            visits.map((c, index) => (
              <Pressable
                key={c.id}
                onPress={() => navigation.navigate('ConsultationDetail', { consultationId: c.id, petId })}
                style={({ pressed }) => [
                  styles.consultation,
                  index === visits.length - 1 && { borderBottomWidth: 0 },
                  c.isSuspended && { opacity: 0.6 },
                  pressed && { backgroundColor: Palette.muted },
                ]}
                accessibilityRole="button"
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <View style={styles.headerRow}>
                    <ThemedText type="smallBold" style={{ fontSize: 15 }}>{c.title?.trim() || 'Sin título'}</ThemedText>
                    {c.isSuspended && <Badge label="Suspendida" />}
                  </View>
                  <ThemedText type="small" themeColor="textSecondary" numberOfLines={2}>
                    {c.description?.trim() || 'Sin descripción'}
                  </ThemedText>
                </View>
                <ThemedText type="small" themeColor="textSecondary">
                  {c.date ? formatDate(c.date) : 'Sin fecha'} ›
                </ThemedText>
              </Pressable>
            ))
          )}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  card: { backgroundColor: Palette.card, borderRadius: 14, padding: 16, gap: 16, ...CardShadow },
  historyCard: { padding: 0, gap: 0, overflow: 'hidden' },
  photo: { alignSelf: 'center', width: 180, height: 180, borderRadius: 12, overflow: 'hidden', backgroundColor: Palette.primary, alignItems: 'center', justifyContent: 'center' },
  photoInitials: { color: Palette.primaryForeground, fontSize: 48, lineHeight: 56, fontWeight: '600' },
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 12, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: Palette.border, paddingTop: 16 },
  field: { width: '50%', gap: 2 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: Palette.muted },
  consultations: {},
  consultation: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingHorizontal: 20, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: Palette.muted },
});