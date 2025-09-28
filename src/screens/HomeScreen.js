import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar,
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../assets/theme';

export default function HomeScreen() {
  const [selectedFilter, setSelectedFilter] = useState('Principais esportes');
  
  // Dados mockados
  const currentDate = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const filterButtons = [
    'Principais esportes',
    'Tutoriais de Exercícios',
    'Desafios da turma',
    'Mural de recados'
  ];

  const agendaData = [
    { day: 'Seg', date: '15', activity: 'Futebol' },
    { day: 'Ter', date: '16', activity: 'Vôlei' },
    { day: 'Qua', date: '17', activity: 'Basquete' },
    { day: 'Qui', date: '18', activity: 'Handebol' },
    { day: 'Sex', date: '19', activity: 'Atletismo' },
    { day: 'Sáb', date: '20', activity: 'Natação' },
    { day: 'Dom', date: '21', activity: 'Descanso' }
  ];

  const aulasData = [
    {
      id: 1,
      title: 'Aula de Futebol',
      professor: 'Prof. João Silva',
      date: '15 de Janeiro de 2025, 14:00',
      status: 'Agendado'
    },
    {
      id: 2,
      title: 'Aula de Vôlei',
      professor: 'Prof. Maria Santos',
      date: '16 de Janeiro de 2025, 15:30',
      status: 'Agendado'
    }
  ];

  const desafiosData = [
    {
      id: 1,
      title: 'Desafio de Resistência',
      description: 'Complete 30 minutos de corrida contínua'
    },
    {
      id: 2,
      title: 'Desafio de Flexibilidade',
      description: 'Faça alongamentos por 15 minutos diários'
    }
  ];

  const rankingData = [
    { position: 1, name: 'Carlos Silva', points: 1250, medal: '🥇' },
    { position: 2, name: 'Ana Costa', points: 1180, medal: '🥈' },
    { position: 3, name: 'Pedro Lima', points: 1100, medal: '🥉' }
  ];

  const handleFilterPress = (filter) => {
    setSelectedFilter(filter);
  };

  const handleVerMais = (aulaId) => {
    console.log('Ver mais aula:', aulaId);
  };

  const handleLeiaMais = (desafioId) => {
    console.log('Leia mais desafio:', desafioId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Saudação */}
        <View style={styles.greetingContainer}>
          <Text style={styles.greeting}>Olá, Alice Campos!</Text>
          <Text style={styles.date}>{currentDate}</Text>
        </View>

        {/* Botões de Filtro */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {filterButtons.map((filter, index) => (
              <TouchableOpacity
                key={index}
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

        {/* Agenda de Práticas */}
        <View style={styles.section}>
          <Text style={styles.greeting}>Agenda de práticas</Text>
          <View style={styles.agendaContainer}>
            {agendaData.map((item, index) => (
              <View key={index} style={styles.agendaItem}>
                <Text style={styles.agendaDay}>{item.day}</Text>
                <Text style={styles.agendaDate}>{item.date}</Text>
                <Text style={styles.agendaActivity}>{item.activity}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Suas Aulas */}
        <View style={styles.section}>
          <Text style={styles.greeting}>Suas aulas</Text>
          {aulasData.map((aula) => (
            <View key={aula.id} style={styles.aulaCard}>
              <View style={styles.aulaHeader}>
                <Text style={styles.aulaTitle}>{aula.title}</Text>
                <TouchableOpacity 
                  style={styles.verMaisButton}
                  onPress={() => handleVerMais(aula.id)}
                >
                  <Text style={styles.verMaisText}>Ver Mais</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.aulaProfessor}>{aula.professor}</Text>
              <Text style={styles.aulaDate}>{aula.date}</Text>
              <View style={styles.aulaStatus}>
                <Text style={styles.statusText}>{aula.status}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Seus Desafios */}
        <View style={styles.section}>
          <Text style={styles.greeting}>Seus desafios</Text>
          {desafiosData.map((desafio) => (
            <View key={desafio.id} style={styles.desafioCard}>
              <Text style={styles.desafioTitle}>{desafio.title}</Text>
              <Text style={styles.desafioDescription}>{desafio.description}</Text>
              <TouchableOpacity 
                style={styles.leiaMaisButton}
                onPress={() => handleLeiaMais(desafio.id)}
              >
                <Text style={styles.leiaMaisText}>Leia mais aqui</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Ranking dos Alunos */}
        <View style={styles.section}>
          <Text style={styles.greeting}>Ranking dos alunos</Text>
          <View style={styles.rankingContainer}>
            {rankingData.map((aluno) => (
              <View key={aluno.position} style={styles.rankingItem}>
                <View style={styles.rankingPosition}>
                  <Text style={styles.medal}>{aluno.medal}</Text>
                  <Text style={styles.positionNumber}>{aluno.position}º</Text>
                </View>
                <View style={styles.rankingInfo}>
                  <Text style={styles.rankingName}>{aluno.name}</Text>
                  <Text style={styles.rankingPoints}>{aluno.points} pontos</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Espaço para bottom navigation */}
        <View style={styles.bottomSpacer} />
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
  greetingContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
  },
  greeting: {
    ...theme.fonts.title,
    color: theme.colors.black,
    marginBottom: theme.spacing.xs,
  },
  date: {
    ...theme.fonts.body,
    color: theme.colors.gray,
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
  section: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.fonts.boldLarge,
    color: theme.colors.black,
    marginBottom: theme.spacing.md,
  },
  agendaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  agendaItem: {
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    minWidth: 50,
    ...theme.shadows.sm,
  },
  agendaDay: {
    ...theme.fonts.caption,
    color: theme.colors.gray,
    marginBottom: theme.spacing.xs,
  },
  agendaDate: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    fontSize: 16,
    marginBottom: theme.spacing.xs,
  },
  agendaActivity: {
    ...theme.fonts.caption,
    color: theme.colors.gray,
    textAlign: 'center',
  },
  aulaCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.md,
  },
  aulaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  aulaTitle: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    flex: 1,
  },
  verMaisButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  verMaisText: {
    ...theme.fonts.caption,
    color: theme.colors.white,
    fontWeight: 'bold',
  },
  aulaProfessor: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    marginBottom: theme.spacing.xs,
  },
  aulaDate: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    marginBottom: theme.spacing.sm,
  },
  aulaStatus: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.success,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  statusText: {
    ...theme.fonts.caption,
    color: theme.colors.white,
    fontWeight: 'bold',
  },
  desafioCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.md,
  },
  desafioTitle: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginBottom: theme.spacing.sm,
  },
  desafioDescription: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    marginBottom: theme.spacing.md,
  },
  leiaMaisButton: {
    alignSelf: 'flex-start',
  },
  leiaMaisText: {
    ...theme.fonts.body,
    color: theme.colors.primary,
    textDecorationLine: 'underline',
  },
  rankingContainer: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    ...theme.shadows.md,
  },
  rankingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightGray,
  },
  rankingPosition: {
    alignItems: 'center',
    marginRight: theme.spacing.md,
    minWidth: 60,
  },
  medal: {
    fontSize: 24,
    marginBottom: theme.spacing.xs,
  },
  positionNumber: {
    ...theme.fonts.caption,
    color: theme.colors.gray,
  },
  rankingInfo: {
    flex: 1,
  },
  rankingName: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginBottom: theme.spacing.xs,
  },
  rankingPoints: {
    ...theme.fonts.body,
    color: theme.colors.gray,
  },
  bottomSpacer: {
    height: 100, // Espaço para bottom navigation
  },
});
