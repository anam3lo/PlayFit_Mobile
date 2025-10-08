import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../assets/theme';

export default function ActivityHistoryScreen({ navigation }) {
  const [selectedFilter, setSelectedFilter] = useState('Todas');

  const filters = ['Todas', 'Esta Semana', 'Este Mês', 'Este Ano'];

  // Dados mockados do histórico
  const activityHistory = [
    {
      id: 1,
      title: 'Aula de Futebol',
      date: '15 de Janeiro de 2025',
      time: '14:00 - 15:30',
      status: 'Concluída',
      points: 50,
      category: 'Esportes',
      professor: 'Prof. João Silva'
    },
    {
      id: 2,
      title: 'Treino de Resistência',
      date: '14 de Janeiro de 2025',
      time: '16:00 - 17:00',
      status: 'Concluída',
      points: 40,
      category: 'Fitness',
      professor: 'Prof. Maria Santos'
    },
    {
      id: 3,
      title: 'Desafio de Resistência Cardio',
      date: '13 de Janeiro de 2025',
      time: '08:00 - 08:30',
      status: 'Concluída',
      points: 30,
      category: 'Desafio',
      professor: 'Sistema PlayFit'
    },
    {
      id: 4,
      title: 'Aula de Vôlei',
      date: '12 de Janeiro de 2025',
      time: '15:30 - 17:00',
      status: 'Concluída',
      points: 45,
      category: 'Esportes',
      professor: 'Prof. Ana Costa'
    },
    {
      id: 5,
      title: 'Aula de Basquete',
      date: '11 de Janeiro de 2025',
      time: '14:00 - 15:30',
      status: 'Concluída',
      points: 35,
      category: 'Esportes',
      professor: 'Prof. Pedro Lima'
    },
    {
      id: 6,
      title: 'Alongamento',
      date: '10 de Janeiro de 2025',
      time: '16:00 - 16:30',
      status: 'Concluída',
      points: 20,
      category: 'Fitness',
      professor: 'Prof. Maria Santos'
    }
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  const handleFilterPress = (filter) => {
    setSelectedFilter(filter);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Concluída':
        return theme.colors.success;
      case 'Em andamento':
        return theme.colors.warning;
      case 'Cancelada':
        return theme.colors.error;
      default:
        return theme.colors.gray;
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Esportes':
        return 'football';
      case 'Fitness':
        return 'fitness';
      case 'Desafio':
        return 'trophy';
      default:
        return 'star';
    }
  };

  const totalPoints = activityHistory.reduce((sum, activity) => sum + activity.points, 0);
  const totalActivities = activityHistory.length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.black} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Histórico de Atividades</Text>
        </View>

        {/* Resumo */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{totalActivities}</Text>
            <Text style={styles.summaryLabel}>Atividades Concluídas</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{totalPoints}</Text>
            <Text style={styles.summaryLabel}>Pontos Totais</Text>
          </View>
        </View>

        {/* Filtros */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterButton,
                  selectedFilter === filter && styles.filterButtonActive
                ]}
                onPress={() => handleFilterPress(filter)}
              >
                <Text style={[
                  styles.filterButtonText,
                  selectedFilter === filter && styles.filterButtonTextActive
                ]}>
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Lista de Atividades */}
        <View style={styles.activitiesContainer}>
          {activityHistory.map((activity) => (
            <View key={activity.id} style={styles.activityCard}>
              <View style={styles.activityHeader}>
                <View style={styles.activityIcon}>
                  <Ionicons 
                    name={getCategoryIcon(activity.category)} 
                    size={20} 
                    color={theme.colors.primary} 
                  />
                </View>
                <View style={styles.activityInfo}>
                  <Text style={styles.activityTitle}>{activity.title}</Text>
                  <Text style={styles.activityDate}>{activity.date} • {activity.time}</Text>
                  <Text style={styles.activityProfessor}>{activity.professor}</Text>
                </View>
                <View style={styles.activityPoints}>
                  <Text style={styles.pointsText}>+{activity.points}</Text>
                  <Text style={styles.pointsLabel}>pts</Text>
                </View>
              </View>
              
              <View style={styles.activityFooter}>
                <View style={styles.categoryContainer}>
                  <Text style={styles.categoryText}>{activity.category}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(activity.status) }]}>
                  <Text style={styles.statusText}>{activity.status}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightGray,
  },
  backButton: {
    marginRight: theme.spacing.md,
  },
  headerTitle: {
    ...theme.fonts.boldLarge,
    color: theme.colors.black,
  },
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  summaryValue: {
    ...theme.fonts.titleLarge,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  summaryLabel: {
    ...theme.fonts.caption,
    color: theme.colors.gray,
    textAlign: 'center',
  },
  filterContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  filterButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.white,
    marginRight: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
  },
  filterButtonActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  filterButtonText: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    fontSize: 14,
  },
  filterButtonTextActive: {
    color: theme.colors.white,
  },
  activitiesContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  activityCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  activityHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginBottom: theme.spacing.xs,
  },
  activityDate: {
    ...theme.fonts.caption,
    color: theme.colors.gray,
    marginBottom: theme.spacing.xs,
  },
  activityProfessor: {
    ...theme.fonts.caption,
    color: theme.colors.gray,
  },
  activityPoints: {
    alignItems: 'center',
  },
  pointsText: {
    ...theme.fonts.bold,
    color: theme.colors.primary,
    fontSize: 16,
  },
  pointsLabel: {
    ...theme.fonts.caption,
    color: theme.colors.gray,
  },
  activityFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryContainer: {
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  categoryText: {
    ...theme.fonts.caption,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  statusBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  statusText: {
    ...theme.fonts.caption,
    color: theme.colors.white,
    fontWeight: 'bold',
  },
});
