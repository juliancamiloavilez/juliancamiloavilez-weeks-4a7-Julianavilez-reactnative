import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { useCreateGame } from '../hooks/useItems';

type CreateNavProp = NativeStackNavigationProp<RootStackParamList, 'Create'>;

const GENRES = ['shooter', 'puzzle', 'fighting', 'racing', 'platform', 'action', 'sports'] as const;

export function CreateScreen(): React.JSX.Element {
  const navigation = useNavigation<CreateNavProp>();

  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState<string>('action');
  const [year, setYear] = useState('');
  const [manufacturer, setManufacturer] = useState('');
  const [players, setPlayers] = useState('1');
  const [description, setDescription] = useState('');

  const { mutate: createGame, isPending } = useCreateGame();

  function handleSubmit(): void {
    if (!title.trim()) return;

    createGame(
      {
        title: title.trim(),
        genre: genre as GameGenre,
        year: parseInt(year, 10) || 1980,
        manufacturer: manufacturer.trim(),
        players: parseInt(players, 10) || 1,
        description: description.trim(),
      },
      {
        onSuccess: () => navigation.goBack(),
      },
    );
  }

  const canSubmit = title.trim().length > 0 && !isPending;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.sectionLabel}>Nuevo juego arcade</Text>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Título <Text style={styles.required}>*</Text></Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Título del juego..."
            placeholderTextColor={COLORS.textMuted}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Género</Text>
          <View style={styles.genreRow}>
            {GENRES.map((g) => (
              <Pressable
                key={g}
                style={[styles.genreChip, genre === g && styles.genreChipActive]}
                onPress={() => setGenre(g)}
              >
                <Text style={[styles.genreChipText, genre === g && styles.genreChipTextActive]}>
                  {g}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.fieldRow}>
          <View style={styles.fieldHalf}>
            <Text style={styles.fieldLabel}>Año</Text>
            <TextInput
              style={styles.input}
              value={year}
              onChangeText={setYear}
              placeholder="1980"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="number-pad"
            />
          </View>
          <View style={styles.fieldHalf}>
            <Text style={styles.fieldLabel}>Jugadores</Text>
            <TextInput
              style={styles.input}
              value={players}
              onChangeText={setPlayers}
              placeholder="1"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="number-pad"
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Fabricante</Text>
          <TextInput
            style={styles.input}
            value={manufacturer}
            onChangeText={setManufacturer}
            placeholder="Namco, Capcom, Sega..."
            placeholderTextColor={COLORS.textMuted}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Descripción</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={description}
            onChangeText={setDescription}
            placeholder="Descripción opcional..."
            placeholderTextColor={COLORS.textMuted}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <Pressable
          style={[styles.button, !canSubmit && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={!canSubmit}
        >
          {isPending ? (
            <ActivityIndicator size="small" color={COLORS.background} />
          ) : (
            <Text style={styles.buttonText}>Crear juego</Text>
          )}
        </Pressable>

        <Pressable style={styles.cancel} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>Cancelar</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

type GameGenre = typeof GENRES[number];

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxl },
  sectionLabel: { ...TYPOGRAPHY.label, textTransform: 'uppercase', letterSpacing: 0.8 },
  field: { gap: SPACING.xs },
  fieldRow: { flexDirection: 'row', gap: SPACING.md },
  fieldHalf: { flex: 1, gap: SPACING.xs },
  fieldLabel: { ...TYPOGRAPHY.body, fontWeight: '600' },
  required: { color: COLORS.error },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: SPACING.sm,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  multiline: { minHeight: 96, paddingTop: SPACING.sm },
  genreRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs },
  genreChip: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  genreChipActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  genreChipText: { ...TYPOGRAPHY.caption, textTransform: 'capitalize' },
  genreChipTextActive: { color: COLORS.background, fontWeight: '700' },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  buttonDisabled: { opacity: 0.45 },
  buttonText: { ...TYPOGRAPHY.body, fontWeight: '700', color: COLORS.background },
  cancel: { alignItems: 'center', padding: SPACING.sm },
  cancelText: { ...TYPOGRAPHY.body, color: COLORS.textMuted },
});
