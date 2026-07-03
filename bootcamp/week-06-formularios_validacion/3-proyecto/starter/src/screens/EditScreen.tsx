import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { RootStackParamList } from '../navigation/types';
import { FormField } from '../components/FormField';
import { gameSchema, type GameFormData } from '../schemas/itemSchema';
import { useGameById, useUpdateGame } from '../hooks/useItems';

type EditNavProp = NativeStackNavigationProp<RootStackParamList, 'Edit'>;
type EditRouteProp = RouteProp<RootStackParamList, 'Edit'>;

export function EditScreen(): React.JSX.Element {
  const navigation = useNavigation<EditNavProp>();
  const route = useRoute<EditRouteProp>();
  const { id } = route.params;

  const { data: game, isLoading } = useGameById(id);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<GameFormData>({
    resolver: zodResolver(gameSchema),
    defaultValues: { title: '', genre: '', year: undefined, manufacturer: '', players: undefined, description: '' },
  });

  const { mutate: updateGame, isPending } = useUpdateGame();

  useEffect(() => {
    if (game) {
      reset({
        title: game.title,
        genre: game.genre,
        year: game.year,
        manufacturer: game.manufacturer,
        players: game.players,
        description: game.description ?? '',
      });
    }
  }, [game, reset]);

  function onSubmit(data: GameFormData): void {
    updateGame(
      { id, ...data, year: data.year ?? new Date().getFullYear(), players: data.players ?? 1 },
      {
        onSuccess: () => navigation.goBack(),
      },
    );
  }

  const canSubmit = !isSubmitting && !isPending && isDirty;

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
      </View>
    );
  }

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
        <FormField
          control={control}
          name="title"
          label="Título *"
          placeholder="Ej: Street Fighter II"
          returnKeyType="next"
          errorMessage={errors.title?.message}
        />

        <FormField
          control={control}
          name="genre"
          label="Género *"
          placeholder="Ej: fighting, shooter, puzzle..."
          returnKeyType="next"
          errorMessage={errors.genre?.message}
        />

        <FormField
          control={control}
          name="manufacturer"
          label="Fabricante *"
          placeholder="Ej: Capcom, Namco, Sega..."
          returnKeyType="next"
          errorMessage={errors.manufacturer?.message}
        />

        <FormField
          control={control}
          name="year"
          label="Año *"
          placeholder="Ej: 1991"
          keyboardType="number-pad"
          errorMessage={errors.year?.message}
        />

        <FormField
          control={control}
          name="players"
          label="Jugadores (1-4)"
          placeholder="Ej: 2"
          keyboardType="number-pad"
          errorMessage={errors.players?.message}
        />

        <FormField
          control={control}
          name="description"
          label="Descripción"
          placeholder="Descripción opcional del juego..."
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          errorMessage={errors.description?.message}
        />

        <View style={styles.actions}>
          <Pressable
            style={[styles.button, !canSubmit && styles.buttonDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={!canSubmit}
          >
            {isSubmitting || isPending
              ? <ActivityIndicator size="small" color={COLORS.background} />
              : <Text style={styles.buttonText}>Guardar cambios</Text>
            }
          </Pressable>

          <Pressable style={styles.cancel} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancelar</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxl },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background },
  actions: { gap: SPACING.sm, marginTop: SPACING.sm },
  button: {
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.45 },
  buttonText: { ...TYPOGRAPHY.body, fontWeight: '700', color: COLORS.background },
  cancel: { alignItems: 'center', padding: SPACING.sm },
  cancelText: { ...TYPOGRAPHY.body, color: COLORS.textMuted },
});
