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

export default function AchievementsScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const categories = ['Todas', 'Atividades', 'Desafios', 'Especiais'];

  // Dados mockados das conquistas
  const achievements = [
    {
      id: 1,
      title: 'Primeira Atividade',
      description: 'Complete sua primeira atividade no PlayFit',
      icon: 'star',
      category: 'Atividades',
      isUnlocked: true,
      unlockedDate: '10 de Janeiro de 2025',
      points: 10
    },
    {
      id: 2,
      title: 'Maratonista',
      description: 'Complete 10 atividades consecutivas',
      icon: 'trophy',
      category: 'Atividades',
      isUnlocked: true,
      unlockedDate: '15 de Janeiro de 2025',
      points: 50
    },
    {
      id: 3,
      title: 'Desafio Aceito',
      description: 'Participe do seu primeiro desafio',
      icon: 'medal',
      category: 'Desafios',
      isUnlocked: true,
      unlockedDate: '13 de Janeiro de 2025',
      points: 25
    },
    {
      id: 4,
      title: 'Atleta Dedicado',
      description: 'Complete 50 atividades no total',
      icon: 'fitness',
      category: 'Atividades',
      isUnlocked: false,
      progress: 12,
      total: 50,
      points: 100
    },
    {
      id: 5,
      title: 'Mestre dos Desafios',
      description: 'Complete 5 desafios diferentes',
      icon: 'ribbon',
      category: 'Desafios',
      isUnlocked: false,
      progress: 1,
      total: 5,
      points: 200
    },
    {
      id: 6,
      title: 'Lenda do PlayFit',
      description: 'Alcance 1000 pontos totais',
      icon: 'diamond',
      category: 'Especiais',
      isUnlocked: false,
      progress: 220,
      total: 1000,
      points: 500
    },
    {
      id: 7,
      title: 'Ponto de Referência',
      description: 'Mantenha-se no top 3 do ranking por uma semana',
      icon: 'podium',
      category: 'Especiais',
      isUnlocked: false,
      progress: 0,
      total: 7,
      points: 300
    },
    {
      id: 8,
      title: 'Consistência',
      description: 'Faça atividades por 30 dias seguidos',
      icon: 'calendar',
      category: 'Atividades',
      isUnlocked: false,
      progress: 5,
      total: 30,
      points: 150
    }
  ];

  const handleBack = () => {
    navigation.goBack();
  };

  const handleCategoryPress = (category) => {
    setSelectedCategory(category);
  };

  const getFilteredAchievements = () => {
    if (selectedCategory === 'Todas') {
      return achievements;
    }
    return achievements.filter(achievement => achievement.category === selectedCategory);
  };

  const getAchievementIcon = (iconName) => {
    const iconMap = {
      'star': 'star',
      'trophy': 'trophy',
      'medal': 'medal',
      'fitness': 'fitness',
      'ribbon': 'ribbon',
      'diamond': 'diamond',
      'podium': 'podium',
      'calendar': 'calendar'
    };
    return iconMap[iconName] || 'star';
  };

  const unlockedCount = achievements.filter(a => a.isUnlocked).length;
  const totalCount = achievements.length;
  const totalPoints = achievements.filter(a => a.isUnlocked).reduce((sum, a) => sum + a.points, 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.black} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Conquistas</Text>
        </View>

        {/* Resumo */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{unlockedCount}/{totalCount}</Text>
            <Text style={styles.summaryLabel}>Conquistas Desbloqueadas</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryValue}>{totalPoints}</Text>
            <Text style={styles.summaryLabel}>Pontos de Conquistas</Text>
          </View>
        </View>

        {/* Filtros */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.filterButton,
                  selectedCategory === category && styles.filterButtonActive
                ]}
                onPress={() => handleCategoryPress(category)}
              >
                <Text style={[
                  styles.filterButtonText,
                  selectedCategory === category && styles.filterButtonTextActive
                ]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Lista de Conquistas */}
        <View style={styles.achievementsContainer}>
          {getFilteredAchievements().map((achievement) => (
            <View 
              key={achievement.id} 
              style={[
                styles.achievementCard,
                !achievement.isUnlocked && styles.achievementCardLocked
              ]}
            >
              <View style={styles.achievementIcon}>
                <Ionicons 
                  name={getAchievementIcon(achievement.icon)} 
                  size={30} 
                  color={achievement.isUnlocked ? theme.colors.primary : theme.colors.lightGray} 
                />
              </View>
              
              <View style={styles.achievementInfo}>
                <Text style={[
                  styles.achievementTitle,
                  !achievement.isUnlocked && styles.achievementTitleLocked
                ]}>
                  {achievement.title}
                </Text>
                <Text style={[
                  styles.achievementDescription,
                  !achievement.isUnlocked && styles.achievementDescriptionLocked
                ]}>
                  {achievement.description}
                </Text>
                
                {achievement.isUnlocked ? (
                  <View style={styles.unlockedInfo}>
                    <Text style={styles.unlockedDate}>
                      Desbloqueado em {achievement.unlockedDate}
                    </Text>
                    <Text style={styles.achievementPoints}>
                      +{achievement.points} pontos
                    </Text>
                  </View>
                ) : (
                  <View style={styles.progressInfo}>
                    <View style={styles.progressBar}>
                      <View 
                        style={[
                          styles.progressFill, 
                          { width: `${(achievement.progress / achievement.total) * 100}%` }
                        ]} 
                      />
                    </View>
                    <Text style={styles.progressText}>
                      {achievement.progress}/{achievement.total} ({Math.round((achievement.progress / achievement.total) * 100)}%)
                    </Text>
                  </View>
                )}
              </View>
              
              <View style={styles.achievementStatus}>
                {achievement.isUnlocked ? (
                  <Ionicons name="checkmark-circle" size={24} color={theme.colors.success} />
                ) : (
                  <Ionicons name="lock-closed" size={24} color={theme.colors.lightGray} />
                )}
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
  achievementsContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  achievementCard: {
    flexDirection: 'row',
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  achievementCardLocked: {
    opacity: 0.6,
  },
  achievementIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginBottom: theme.spacing.xs,
  },
  achievementTitleLocked: {
    color: theme.colors.lightGray,
  },
  achievementDescription: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    marginBottom: theme.spacing.sm,
    lineHeight: 20,
  },
  achievementDescriptionLocked: {
    color: theme.colors.lightGray,
  },
  unlockedInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  unlockedDate: {
    ...theme.fonts.caption,
    color: theme.colors.success,
  },
  achievementPoints: {
    ...theme.fonts.caption,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  progressInfo: {
    marginTop: theme.spacing.sm,
  },
  progressBar: {
    height: 6,
    backgroundColor: theme.colors.lightGray,
    borderRadius: 3,
    marginBottom: theme.spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 3,
  },
  progressText: {
    ...theme.fonts.caption,
    color: theme.colors.gray,
  },
  achievementStatus: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
