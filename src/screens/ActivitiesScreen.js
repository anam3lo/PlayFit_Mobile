import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { theme } from '../assets/theme';

export default function ActivitiesScreen() {
  const activities = [
    { id: 1, name: 'Corrida', duration: '30 min', difficulty: 'Fácil' },
    { id: 2, name: 'Musculação', duration: '45 min', difficulty: 'Médio' },
    { id: 3, name: 'Yoga', duration: '20 min', difficulty: 'Fácil' },
    { id: 4, name: 'Futebol', duration: '60 min', difficulty: 'Difícil' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Atividades Físicas</Text>
        <Text style={styles.subtitle}>
          Escolha uma atividade e comece a se exercitar!
        </Text>

        {activities.map((activity) => (
          <TouchableOpacity key={activity.id} style={styles.activityCard}>
            <View style={styles.activityInfo}>
              <Text style={styles.activityName}>{activity.name}</Text>
              <Text style={styles.activityDuration}>{activity.duration}</Text>
            </View>
            <View style={styles.difficultyContainer}>
              <Text style={[
                styles.difficulty,
                { color: activity.difficulty === 'Fácil' ? colors.success : 
                         activity.difficulty === 'Médio' ? colors.warning : colors.error }
              ]}>
                {activity.difficulty}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+ Adicionar Atividade</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.lg,
  },
  title: {
    ...theme.fonts.titleMedium,
    color: theme.colors.primary,
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    marginBottom: theme.spacing.lg,
  },
  activityCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    ...theme.shadows.md,
  },
  activityInfo: {
    flex: 1,
  },
  activityName: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginBottom: theme.spacing.xs,
  },
  activityDuration: {
    ...theme.fonts.bodySmall,
    color: theme.colors.gray,
  },
  difficultyContainer: {
    alignItems: 'flex-end',
  },
  difficulty: {
    ...theme.fonts.caption,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.lightGray,
  },
  addButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginTop: theme.spacing.lg,
  },
  addButtonText: {
    ...theme.fonts.button,
    color: theme.colors.white,
  },
});
