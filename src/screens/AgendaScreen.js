import React, { useState, useEffect } from 'react';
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
import { useAgenda } from '../contexts/AgendaContext';
import { theme } from '../assets/theme';

export default function AgendaScreen({ navigation }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const { userActivities } = useAgenda();

  // Dados mockados da agenda
  const agendaData = [
    {
      id: 1,
      date: '15-01-2025',
      day: 'Segunda-feira',
      activities: [
        {
          id: 1,
          title: 'Aula de Futebol',
          time: '14:00 - 15:30',
          professor: 'Prof. João Silva',
          location: 'Campo 1',
          status: 'Agendado'
        },
        {
          id: 2,
          title: 'Treino de Resistência',
          time: '16:00 - 17:00',
          professor: 'Prof. Maria Santos',
          location: 'Quadra 2',
          status: 'Agendado'
        }
      ]
    },
    {
      id: 2,
      date: '16-01-2025',
      day: 'Terça-feira',
      activities: [
        {
          id: 3,
          title: 'Aula de Vôlei',
          time: '15:30 - 17:00',
          professor: 'Prof. Ana Costa',
          location: 'Quadra 1',
          status: 'Agendado'
        }
      ]
    },
    {
      id: 3,
      date: '17-01-2025',
      day: 'Quarta-feira',
      activities: [
        {
          id: 4,
          title: 'Aula de Basquete',
          time: '14:00 - 15:30',
          professor: 'Prof. Pedro Lima',
          location: 'Quadra 2',
          status: 'Agendado'
        },
        {
          id: 5,
          title: 'Alongamento',
          time: '16:00 - 16:30',
          professor: 'Prof. Maria Santos',
          location: 'Sala de Alongamento',
          status: 'Agendado'
        }
      ]
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Agendado':
        return theme.colors.success;
      case 'Em andamento':
        return theme.colors.warning;
      case 'Concluído':
        return theme.colors.info;
      default:
        return theme.colors.gray;
    }
  };

  const handleVerDetalhes = (activity) => {
    navigation.navigate('ActivityDetails', { 
      activity: {
        id: activity.id,
        title: activity.title,
        professor: activity.professor,
        date: activity.date,
        time: activity.time,
        location: activity.location,
        status: activity.status
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Agenda</Text>
          <Text style={styles.subtitle}>Suas atividades programadas</Text>
        </View>

        {/* Minhas Atividades Adicionadas */}
        {userActivities.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📅 Minhas Atividades</Text>
            <View style={styles.userActivitiesContainer}>
              {userActivities.map((activity) => (
                <View key={activity.id} style={styles.userActivityCard}>
                  <View style={styles.activityHeader}>
                    <Text style={styles.activityTitle}>{activity.title}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(activity.status) }]}>
                      <Text style={styles.statusText}>{activity.status}</Text>
                    </View>
                  </View>
                  
                  <View style={styles.activityInfo}>
                    <View style={styles.infoRow}>
                      <Ionicons name="fitness-outline" size={16} color={theme.colors.gray} />
                      <Text style={styles.infoText}>{activity.category}</Text>
                    </View>
                    
                    <View style={styles.infoRow}>
                      <Ionicons name="person-outline" size={16} color={theme.colors.gray} />
                      <Text style={styles.infoText}>{activity.professor.name}</Text>
                    </View>
                    
                    <View style={styles.infoRow}>
                      <Ionicons name="time-outline" size={16} color={theme.colors.gray} />
                      <Text style={styles.infoText}>{activity.duration}</Text>
                    </View>
                  </View>
                  
                  <TouchableOpacity 
                    style={styles.detailsButton}
                    onPress={() => handleVerDetalhes(activity)}
                  >
                    <Text style={styles.detailsButtonText}>Ver Detalhes</Text>
                    <Ionicons name="chevron-forward" size={16} color={theme.colors.primary} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Lista de Atividades */}
        <View style={styles.content}>
          {agendaData.map((day) => (
            <View key={day.id} style={styles.dayContainer}>
              <View style={styles.dayHeader}>
                <Text style={styles.dayName}>{day.day}</Text>
                <Text style={styles.dayDate}>{day.date}</Text>
              </View>
              
              {day.activities.map((activity) => (
                <View key={activity.id} style={styles.activityCard}>
                  <View style={styles.activityHeader}>
                    <Text style={styles.activityTitle}>{activity.title}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(activity.status) }]}>
                      <Text style={styles.statusText}>{activity.status}</Text>
                    </View>
                  </View>
                  
                  <View style={styles.activityInfo}>
                    <View style={styles.infoRow}>
                      <Ionicons name="time-outline" size={16} color={theme.colors.gray} />
                      <Text style={styles.infoText}>{activity.time}</Text>
                    </View>
                    
                    <View style={styles.infoRow}>
                      <Ionicons name="person-outline" size={16} color={theme.colors.gray} />
                      <Text style={styles.infoText}>{activity.professor}</Text>
                    </View>
                    
                    <View style={styles.infoRow}>
                      <Ionicons name="location-outline" size={16} color={theme.colors.gray} />
                      <Text style={styles.infoText}>{activity.location}</Text>
                    </View>
                  </View>
                  
                  <TouchableOpacity 
                    style={styles.detailsButton}
                    onPress={() => handleVerDetalhes(activity)}
                  >
                    <Text style={styles.detailsButtonText}>Ver Detalhes</Text>
                    <Ionicons name="chevron-forward" size={16} color={theme.colors.primary} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          ))}
        </View>

        {/* Botão Adicionar Atividade */}
        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add" size={24} color={theme.colors.white} />
          <Text style={styles.addButtonText}>Adicionar Atividade</Text>
        </TouchableOpacity>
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
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  title: {
    ...theme.fonts.title,
    color: theme.colors.black,
    marginBottom: theme.spacing.xs,
  },
  subtitle: {
    ...theme.fonts.body,
    color: theme.colors.gray,
  },
  content: {
    paddingHorizontal: theme.spacing.lg,
  },
  dayContainer: {
    marginBottom: theme.spacing.xl,
  },
  dayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    paddingBottom: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightGray,
  },
  dayName: {
    ...theme.fonts.boldLarge,
    color: theme.colors.black,
  },
  dayDate: {
    ...theme.fonts.body,
    color: theme.colors.gray,
  },
  activityCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.md,
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  activityTitle: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    flex: 1,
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
  activityInfo: {
    marginBottom: theme.spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  infoText: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    marginLeft: theme.spacing.sm,
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.sm,
  },
  detailsButtonText: {
    ...theme.fonts.body,
    color: theme.colors.primary,
    marginRight: theme.spacing.xs,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    marginHorizontal: theme.spacing.lg,
    marginVertical: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.sm,
  },
  addButtonText: {
    ...theme.fonts.button,
    color: theme.colors.white,
    marginLeft: theme.spacing.sm,
  },
  section: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.fonts.boldLarge,
    color: theme.colors.black,
    marginBottom: theme.spacing.md,
  },
  userActivitiesContainer: {
    marginBottom: theme.spacing.lg,
  },
  userActivityCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
  },
});
