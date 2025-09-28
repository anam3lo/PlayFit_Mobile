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

export default function RankingScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState('Semanal');

  // Dados mockados do ranking
  const rankingData = [
    {
      position: 1,
      name: 'Carlos Silva',
      points: 1250,
      medal: '🥇',
      avatar: 'CS',
      change: '+50',
      activities: 15
    },
    {
      position: 2,
      name: 'Ana Costa',
      points: 1180,
      medal: '🥈',
      avatar: 'AC',
      change: '+30',
      activities: 12
    },
    {
      position: 3,
      name: 'Pedro Lima',
      points: 1100,
      medal: '🥉',
      avatar: 'PL',
      change: '+25',
      activities: 11
    },
    {
      position: 4,
      name: 'Maria Santos',
      points: 1050,
      medal: '',
      avatar: 'MS',
      change: '+20',
      activities: 10
    },
    {
      position: 5,
      name: 'João Oliveira',
      points: 980,
      medal: '',
      avatar: 'JO',
      change: '+15',
      activities: 9
    },
    {
      position: 6,
      name: 'Alice Campos',
      points: 920,
      medal: '',
      avatar: 'AC',
      change: '+10',
      activities: 8
    }
  ];

  const periods = ['Semanal', 'Mensal', 'Anual'];

  const getPositionColor = (position) => {
    switch (position) {
      case 1:
        return '#FFD700';
      case 2:
        return '#C0C0C0';
      case 3:
        return '#CD7F32';
      default:
        return theme.colors.gray;
    }
  };

  const getChangeColor = (change) => {
    return change.startsWith('+') ? theme.colors.success : theme.colors.error;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Ranking</Text>
          <Text style={styles.subtitle}>Classificação dos alunos</Text>
        </View>

        {/* Filtros de Período */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {periods.map((period) => (
              <TouchableOpacity
                key={period}
                style={[
                  styles.filterButton,
                  selectedPeriod === period && styles.filterButtonActive
                ]}
                onPress={() => setSelectedPeriod(period)}
              >
                <Text style={[
                  styles.filterButtonText,
                  selectedPeriod === period && styles.filterButtonTextActive
                ]}>
                  {period}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Top 3 Podium */}
        <View style={styles.podiumContainer}>
          <Text style={styles.podiumTitle}>Pódio</Text>
          <View style={styles.podium}>
            {/* 2º lugar */}
            <View style={[styles.podiumItem, styles.secondPlace]}>
              <View style={styles.podiumAvatar}>
                <Text style={styles.podiumAvatarText}>{rankingData[1].avatar}</Text>
              </View>
              <Text style={styles.podiumName}>{rankingData[1].name}</Text>
              <Text style={styles.podiumPoints}>{rankingData[1].points} pts</Text>
              <Text style={styles.podiumMedal}>{rankingData[1].medal}</Text>
            </View>

            {/* 1º lugar */}
            <View style={[styles.podiumItem, styles.firstPlace]}>
              <View style={styles.podiumAvatar}>
                <Text style={styles.podiumAvatarText}>{rankingData[0].avatar}</Text>
              </View>
              <Text style={styles.podiumName}>{rankingData[0].name}</Text>
              <Text style={styles.podiumPoints}>{rankingData[0].points} pts</Text>
              <Text style={styles.podiumMedal}>{rankingData[0].medal}</Text>
            </View>

            {/* 3º lugar */}
            <View style={[styles.podiumItem, styles.thirdPlace]}>
              <View style={styles.podiumAvatar}>
                <Text style={styles.podiumAvatarText}>{rankingData[2].avatar}</Text>
              </View>
              <Text style={styles.podiumName}>{rankingData[2].name}</Text>
              <Text style={styles.podiumPoints}>{rankingData[2].points} pts</Text>
              <Text style={styles.podiumMedal}>{rankingData[2].medal}</Text>
            </View>
          </View>
        </View>

        {/* Lista Completa do Ranking */}
        <View style={styles.rankingContainer}>
          <Text style={styles.rankingTitle}>Classificação Completa</Text>
          {rankingData.map((student) => (
            <View key={student.position} style={styles.rankingItem}>
              <View style={styles.rankingPosition}>
                <Text style={[styles.positionNumber, { color: getPositionColor(student.position) }]}>
                  {student.position}º
                </Text>
                {student.medal && <Text style={styles.medal}>{student.medal}</Text>}
              </View>
              
              <View style={styles.rankingAvatar}>
                <Text style={styles.rankingAvatarText}>{student.avatar}</Text>
              </View>
              
              <View style={styles.rankingInfo}>
                <Text style={styles.rankingName}>{student.name}</Text>
                <Text style={styles.rankingDetails}>
                  {student.activities} atividades • {student.points} pontos
                </Text>
              </View>
              
              <View style={styles.rankingChange}>
                <Text style={[styles.changeText, { color: getChangeColor(student.change) }]}>
                  {student.change}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* Estatísticas */}
        <View style={styles.statsContainer}>
          <Text style={styles.statsTitle}>Suas Estatísticas</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>6º</Text>
              <Text style={styles.statLabel}>Posição Atual</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>920</Text>
              <Text style={styles.statLabel}>Pontos</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>8</Text>
              <Text style={styles.statLabel}>Atividades</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>+10</Text>
              <Text style={styles.statLabel}>Esta Semana</Text>
            </View>
          </View>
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
  podiumContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  podiumTitle: {
    ...theme.fonts.boldLarge,
    color: theme.colors.black,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
  podium: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  podiumItem: {
    alignItems: 'center',
    marginHorizontal: theme.spacing.sm,
  },
  firstPlace: {
    order: 2,
  },
  secondPlace: {
    order: 1,
  },
  thirdPlace: {
    order: 3,
  },
  podiumAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  podiumAvatarText: {
    ...theme.fonts.bold,
    color: theme.colors.white,
    fontSize: 20,
  },
  podiumName: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    textAlign: 'center',
    marginBottom: theme.spacing.xs,
  },
  podiumPoints: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    marginBottom: theme.spacing.xs,
  },
  podiumMedal: {
    fontSize: 24,
  },
  rankingContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  rankingTitle: {
    ...theme.fonts.boldLarge,
    color: theme.colors.black,
    marginBottom: theme.spacing.md,
  },
  rankingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.sm,
    ...theme.shadows.sm,
  },
  rankingPosition: {
    alignItems: 'center',
    marginRight: theme.spacing.md,
    minWidth: 40,
  },
  positionNumber: {
    ...theme.fonts.bold,
    fontSize: 16,
  },
  medal: {
    fontSize: 16,
    marginTop: theme.spacing.xs,
  },
  rankingAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  rankingAvatarText: {
    ...theme.fonts.bold,
    color: theme.colors.gray,
    fontSize: 14,
  },
  rankingInfo: {
    flex: 1,
  },
  rankingName: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginBottom: theme.spacing.xs,
  },
  rankingDetails: {
    ...theme.fonts.caption,
    color: theme.colors.gray,
  },
  rankingChange: {
    alignItems: 'flex-end',
  },
  changeText: {
    ...theme.fonts.bold,
    fontSize: 14,
  },
  statsContainer: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  statsTitle: {
    ...theme.fonts.boldLarge,
    color: theme.colors.black,
    marginBottom: theme.spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    width: '48%',
    marginBottom: theme.spacing.sm,
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  statValue: {
    ...theme.fonts.titleMedium,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  statLabel: {
    ...theme.fonts.caption,
    color: theme.colors.gray,
    textAlign: 'center',
  },
});
