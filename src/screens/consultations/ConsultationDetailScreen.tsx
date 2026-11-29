import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CardShadow, Palette } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Badge } from '@/components/common/Badge';
import { ListState } from '@/components/common/ListState';
import type { PetsStackParamList } from '@/navigation/types';
import type { IConsultationWithParticipantsResponse } from '@/services/consultation/IConsultation';
import { handleGetByIdConsultation, handleGetConsultationAttachmentUrl } from '@/services/consultation/consultationService';
import { formatDate, hasDateTime } from '@/utils/datetime';
import { errorMessage } from '@/utils/errors';

type Props = NativeStackScreenProps<PetsStackParamList, 'ConsultationDetail'>;

export default function ConsultationDetailScreen({ route }: Props) {
  const { consultationId, petId } = route.params;
  const [consultation, setConsultation] = useState<IConsultationWithParticipantsResponse | null>(null);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [opening, setOpening] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setError('');
    handleGetByIdConsultation(String(consultationId))
      .then((response) => {
        if (!active) return;
        if (response.petId !== petId) setError('No se encontró la consulta.');
        else setConsultation(response);
      })
      .catch((e) => active && setError(errorMessage(e, 'No se pudo cargar la consulta.')));
    return () => { active = false; };
  }, [consultationId, petId, reloadKey]);

  const openAttachment = async (blobName: string) => {
    if (opening) return;
    setOpening(blobName);
    try {
      const url = await handleGetConsultationAttachmentUrl(String(consultationId), blobName);
      await WebBrowser.openBrowserAsync(url);
    } catch (e) {
      Alert.alert('Error', errorMessage(e, 'No se pudo abrir el adjunto.'));
    } finally {
      setOpening(null);
    }
  };

  if (!consultation) {
    return (
      <ThemedView style={{ flex: 1 }}>
        <ListState
          isLoading={!error}
          error={error}
          isEmpty={false}
          loadingLabel="Cargando consulta..."
          emptyLabel="No se encontró la consulta."
          onRetry={() => setReloadKey((k) => k + 1)}
        />
      </ThemedView>
    );
  }

  const fields = [
    { label: 'Fecha', value: hasDateTime(consultation.date) ? formatDate(consultation.date) : 'Sin fecha' },
    { label: 'Mascota', value: consultation.petName?.trim() || 'Sin registrar' },
    { label: 'Veterinario', value: consultation.veterinarianName?.trim() || 'Sin registrar' },
  ];
  const attachments = consultation.attachments ?? [];

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <View style={styles.row}>
            <ThemedText type="subtitle" style={{ fontSize: 24, lineHeight: 30 }}>
              {consultation.title?.trim() || 'Sin título'}
            </ThemedText>
            {consultation.isSuspended && <Badge label="Suspendida" />}
          </View>

          <View style={{ gap: 12 }}>
            {fields.map(({ label, value }) => (
              <View key={label}>
                <ThemedText type="small" themeColor="textSecondary">{label}</ThemedText>
                <ThemedText type="smallBold" style={{ fontSize: 15 }}>{value}</ThemedText>
              </View>
            ))}
          </View>

          <View style={styles.divider} />

          <View style={{ gap: 4 }}>
            <ThemedText type="smallBold" style={{ fontSize: 16 }}>Descripción</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              {consultation.description?.trim() || 'Sin descripción'}
            </ThemedText>
          </View>
        </View>

        <View style={styles.card}>
          <ThemedText type="smallBold" style={{ fontSize: 18 }}>Adjuntos</ThemedText>
          {attachments.length === 0 ? (
            <ThemedText type="small" themeColor="textSecondary">No hay archivos adjuntos.</ThemedText>
          ) : (
            <View style={{ gap: 8 }}>
              {attachments.map(({ blobName, fileName }) => (
                <Pressable
                  key={blobName}
                  onPress={() => openAttachment(blobName)}
                  disabled={opening !== null}
                  style={({ pressed }) => [styles.attachment, pressed && { backgroundColor: Palette.muted }]}
                  accessibilityRole="link"
                >
                  <ThemedText type="small" style={{ flex: 1 }} numberOfLines={1}>
                    📄 {fileName || blobName}
                  </ThemedText>
                  {opening === blobName ? (
                    <ActivityIndicator size="small" color={Palette.primary} />
                  ) : (
                    <ThemedText type="smallBold" themeColor="textSecondary">Abrir ›</ThemedText>
                  )}
                </Pressable>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  card: { backgroundColor: Palette.card, borderRadius: 14, padding: 16, gap: 16, ...CardShadow },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: Palette.border },
  attachment: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: Palette.border },
});