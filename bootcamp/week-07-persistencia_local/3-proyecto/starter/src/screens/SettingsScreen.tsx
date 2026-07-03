import React, { useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import * as SecureStore from 'expo-secure-store';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import { usePreferences, type SortBy } from '../hooks/usePreferences';

const SENSITIVE_KEY = 'arcade_operator_code';
const MOCK_OPERATOR_CODE = 'ARC-2024-SECRET';

export function SettingsScreen(): React.JSX.Element {
  const {
    sortBy,
    setSortBy,
    compactMode,
    setCompactMode,
    gamesPerPage,
    setGamesPerPage,
  } = usePreferences();

  const [isSaved, setIsSaved] = useState(false);
  const [maskedValue, setMaskedValue] = useState<string | null>(null);

  async function handleSaveSensitive(): Promise<void> {
    await SecureStore.setItemAsync(SENSITIVE_KEY, MOCK_OPERATOR_CODE);
    setIsSaved(true);
    Alert.alert('Guardado', 'Código de operador guardado de forma segura.');
  }

  async function handleReadSensitive(): Promise<void> {
    const value = await SecureStore.getItemAsync(SENSITIVE_KEY);
    if (value) {
      const masked = value.slice(0, 3) + '•••' + value.slice(-3);
      setMaskedValue(masked);
    } else {
      Alert.alert('No encontrado', 'No hay código de operador guardado aún.');
    }
  }

  async function handleDeleteSensitive(): Promise<void> {
    await SecureStore.deleteItemAsync(SENSITIVE_KEY);
    setIsSaved(false);
    setMaskedValue(null);
    Alert.alert('Eliminado', 'Código de operador removido de SecureStore.');
  }

  const sortOptions: { label: string; value: SortBy }[] = [
    { label: 'Título', value: 'title' },
    { label: 'Año', value: 'year' },
    { label: 'Fabricante', value: 'manufacturer' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>

      <Text style={styles.sectionTitle}>Preferencias Arcade</Text>
      <Text style={styles.sectionHint}>
        Estos valores se persisten con MMKV. Cambian en tiempo real.
      </Text>

      <View style={styles.row}>
        <View style={styles.rowInfo}>
          <Text style={styles.rowLabel}>Modo compacto</Text>
          <Text style={styles.rowDesc}>
            Muestra menos información por juego en la lista
          </Text>
        </View>
        <Switch
          value={compactMode}
          onValueChange={(v) => setCompactMode(v)}
          trackColor={{ false: COLORS.border, true: COLORS.accent }}
          thumbColor={COLORS.background}
        />
      </View>

      <View style={[styles.row, styles.rowColumn]}>
        <Text style={styles.rowLabel}>Ordenar por</Text>
        <View style={styles.segmented}>
          {sortOptions.map((opt) => (
            <Pressable
              key={opt.value}
              style={[
                styles.segment,
                sortBy === opt.value && styles.segmentActive,
              ]}
              onPress={() => setSortBy(opt.value)}
            >
              <Text
                style={[
                  styles.segmentText,
                  sortBy === opt.value && styles.segmentTextActive,
                ]}
              >
                {opt.label}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.rowDesc}>
          Valor actual: <Text style={styles.mono}>{sortBy}</Text>
        </Text>
      </View>

      <View style={[styles.row, styles.rowColumn]}>
        <Text style={styles.rowLabel}>Juegos por página</Text>
        <View style={styles.segmented}>
          {([5, 10, 20] as const).map((n) => (
            <Pressable
              key={n}
              style={[
                styles.segment,
                gamesPerPage === n && styles.segmentActive,
              ]}
              onPress={() => setGamesPerPage(n)}
            >
              <Text
                style={[
                  styles.segmentText,
                  gamesPerPage === n && styles.segmentTextActive,
                ]}
              >
                {n}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.rowDesc}>
          Valor actual: <Text style={styles.mono}>{gamesPerPage}</Text>
        </Text>
      </View>

      <Text style={[styles.sectionTitle, { marginTop: SPACING.xl }]}>
        Seguridad (SecureStore)
      </Text>
      <Text style={styles.sectionHint}>
        SecureStore cifra el código de operador del arcade en Keychain/Keystore.
      </Text>

      <Text style={styles.rowDesc}>
        Dato: <Text style={styles.mono}>{SENSITIVE_KEY}</Text>
      </Text>

      {maskedValue && (
        <View style={styles.maskedContainer}>
          <Text style={styles.rowLabel}>Valor leído (enmascarado):</Text>
          <Text style={styles.maskedValue}>{maskedValue}</Text>
        </View>
      )}

      <View style={styles.secureActions}>
        <Pressable style={styles.btnSecure} onPress={handleSaveSensitive}>
          <Text style={styles.btnSecureText}>💾 Guardar</Text>
        </Pressable>
        <Pressable
          style={[styles.btnSecure, styles.btnSecureAlt]}
          onPress={handleReadSensitive}
        >
          <Text style={[styles.btnSecureText, { color: COLORS.accent }]}>
            🔍 Leer
          </Text>
        </Pressable>
        <Pressable
          style={[styles.btnSecure, styles.btnDanger]}
          onPress={handleDeleteSensitive}
        >
          <Text style={[styles.btnSecureText, { color: COLORS.error }]}>
            🗑️ Eliminar
          </Text>
        </Pressable>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>
          💡 En un arcade real guardarías aquí el código de operador, la clave
          de la máquina o el PIN de administración — nunca en AsyncStorage ni
          MMKV sin cifrar.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SPACING.lg, paddingBottom: SPACING.xxl, gap: SPACING.sm },
  sectionTitle: { ...TYPOGRAPHY.h3, marginBottom: SPACING.xs },
  sectionHint: { ...TYPOGRAPHY.caption, marginBottom: SPACING.md, fontStyle: 'italic' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
  },
  rowColumn: { flexDirection: 'column', alignItems: 'flex-start', gap: SPACING.sm },
  rowInfo: { flex: 1, marginRight: SPACING.md },
  rowLabel: { ...TYPOGRAPHY.body, fontWeight: '600' },
  rowDesc: { ...TYPOGRAPHY.caption, marginTop: 2 },
  mono: { fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace' },
  segmented: { flexDirection: 'row', gap: SPACING.xs },
  segment: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  segmentActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  segmentText: { ...TYPOGRAPHY.caption },
  segmentTextActive: { color: COLORS.background, fontWeight: '700' },
  maskedContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  maskedValue: {
    ...TYPOGRAPHY.body,
    fontWeight: '700',
    color: COLORS.accent,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
  secureActions: { flexDirection: 'row', gap: SPACING.sm },
  btnSecure: {
    flex: 1,
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    alignItems: 'center',
  },
  btnSecureAlt: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  btnDanger: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.error,
  },
  btnSecureText: { ...TYPOGRAPHY.caption, fontWeight: '700', color: COLORS.background },
  infoBox: {
    backgroundColor: COLORS.surface,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.accent,
    borderRadius: RADIUS.xs,
    padding: SPACING.md,
    marginTop: SPACING.md,
  },
  infoText: { ...TYPOGRAPHY.caption },
});
