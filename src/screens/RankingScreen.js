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

  // Dados mockados do ranking por período
  const rankingData = {
    Semanal: [
      {
        position: 1,
        name: 'Carlos Silva',
        points: 350,
        medal: '🥇',
        avatar: 'CS',
        change: '+50',
        activities: 8
      },
      {
        position: 2,
        name: 'Ana Costa',
        points: 320,
        medal: '🥈',
        avatar: 'AC',
        change: '+45',
        activities: 7
      },
      {
        position: 3,
        name: 'Pedro Lima',
        points: 290,
        medal: '🥉',
        avatar: 'PL',
        change: '+40',
        activities: 6
      },
      {
        position: 4,
        name: 'Maria Santos',
        points: 260,
        medal: '',
        avatar: 'MS',
        change: '+35',
        activities: 5
      },
      {
        position: 5,
        name: 'João Oliveira',
        points: 230,
        medal: '',
        avatar: 'JO',
        change: '+30',
        activities: 4
      },
      {
        position: 6,
        name: 'Alice Campos',
        points: 200,
        medal: '',
        avatar: 'AC',
        change: '+25',
        activities: 3
      }
    ],
    Mensal: [
      {
        position: 1,
        name: 'Ana Costa',
        points: 1450,
        medal: '🥇',
        avatar: 'AC',
        change: '+180',
        activities: 28
      },
      {
        position: 2,
        name: 'Carlos Silva',
        points: 1380,
        medal: '🥈',
        avatar: 'CS',
        change: '+170',
        activities: 26
      },
      {
        position: 3,
        name: 'Pedro Lima',
        points: 1320,
        medal: '🥉',
        avatar: 'PL',
        change: '+160',
        activities: 24
      },
      {
        position: 4,
        name: 'Maria Santos',
        points: 1250,
        medal: '',
        avatar: 'MS',
        change: '+150',
        activities: 22
      },
      {
        position: 5,
        name: 'João Oliveira',
        points: 1180,
        medal: '',
        avatar: 'JO',
        change: '+140',
        activities: 20
      },
      {
        position: 6,
        name: 'Alice Campos',
        points: 1100,
        medal: '',
        avatar: 'AC',
        change: '+130',
        activities: 18
      }
    ],
    Anual: [
      {
        position: 1,
        name: 'Pedro Lima',
        points: 15800,
        medal: '🥇',
        avatar: 'PL',
        change: '+1200',
        activities: 280
      },
      {
        position: 2,
        name: 'Ana Costa',
        points: 15200,
        medal: '🥈',
        avatar: 'AC',
        change: '+1150',
        activities: 275
      },
      {
        position: 3,
        name: 'Carlos Silva',
        points: 14600,
        medal: '🥉',
        avatar: 'CS',
        change: '+1100',
        activities: 270
      },
      {
        position: 4,
        name: 'Maria Santos',
        points: 13900,
        medal: '',
        avatar: 'MS',
        change: '+1050',
        activities: 265
      },
      {
        position: 5,
        name: 'João Oliveira',
        points: 13200,
        medal: '',
        avatar: 'JO',
        change: '+1000',
        activities: 260
      },
      {
        position: 6,
        name: 'Alice Campos',
        points: 12500,
        medal: '',
        avatar: 'AC',
        change: '+950',
        activities: 255
      }
    ]
  };

  // Dados das estatísticas do usuário por período
  const userStats = {
    Semanal: {
      position: 6,
      points: 200,
      activities: 3,
      change: '+25'
    },
    Mensal: {
      position: 6,
      points: 1100,
      activities: 18,
      change: '+130'
    },
    Anual: {
      position: 6,
      points: 12500,
      activities: 255,
      change: '+950'
    }
  };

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

  // Obter dados do ranking baseado no período selecionado
  const currentRankingData = rankingData[selectedPeriod];
  const currentUserStats = userStats[selectedPeriod];

  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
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
                onPress={() => handlePeriodChange(period)}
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
          <Text style={styles.podiumTitle}>Pódio {selectedPeriod}</Text>
          <View style={styles.podium}>
            {/* 2º lugar */}
            <View style={[styles.podiumItem, styles.secondPlace]}>
              <View style={styles.podiumAvatar}>
                <Text style={styles.podiumAvatarText}>{currentRankingData[1].avatar}</Text>
              </View>
              <Text style={styles.podiumName}>{currentRankingData[1].name}</Text>
              <Text style={styles.podiumPoints}>{currentRankingData[1].points} pts</Text>
              <Text style={styles.podiumMedal}>{currentRankingData[1].medal}</Text>
            </View>

            {/* 1º lugar */}
            <View style={[styles.podiumItem, styles.firstPlace]}>
              <View style={styles.podiumAvatar}>
                <Text style={styles.podiumAvatarText}>{currentRankingData[0].avatar}</Text>
              </View>
              <Text style={styles.podiumName}>{currentRankingData[0].name}</Text>
              <Text style={styles.podiumPoints}>{currentRankingData[0].points} pts</Text>
              <Text style={styles.podiumMedal}>{currentRankingData[0].medal}</Text>
            </View>

            {/* 3º lugar */}
            <View style={[styles.podiumItem, styles.thirdPlace]}>
              <View style={styles.podiumAvatar}>
                <Text style={styles.podiumAvatarText}>{currentRankingData[2].avatar}</Text>
              </View>
              <Text style={styles.podiumName}>{currentRankingData[2].name}</Text>
              <Text style={styles.podiumPoints}>{currentRankingData[2].points} pts</Text>
              <Text style={styles.podiumMedal}>{currentRankingData[2].medal}</Text>
            </View>
          </View>
        </View>

        {/* Lista Completa do Ranking */}
        <View style={styles.rankingContainer}>
          <Text style={styles.rankingTitle}>Classificação Completa - {selectedPeriod}</Text>
          {currentRankingData.map((student) => (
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
          <Text style={styles.statsTitle}>Suas Estatísticas - {selectedPeriod}</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{currentUserStats.position}º</Text>
              <Text style={styles.statLabel}>Posição Atual</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{currentUserStats.points.toLocaleString()}</Text>
              <Text style={styles.statLabel}>Pontos</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{currentUserStats.activities}</Text>
              <Text style={styles.statLabel}>Atividades</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={[styles.statValue, { color: getChangeColor(currentUserStats.change) }]}>
                {currentUserStats.change}
              </Text>
              <Text style={styles.statLabel}>
                {selectedPeriod === 'Semanal' ? 'Esta Semana' : 
                 selectedPeriod === 'Mensal' ? 'Este Mês' : 'Este Ano'}
              </Text>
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
