import React from 'react';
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

export default function ChallengeDetailsScreen({ navigation, route }) {
  const { challenge } = route.params || {};

  // Função para gerar imagem baseada no título do desafio
  const getChallengeImage = (title) => {
    const imageMap = {
      'resistência': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      'cardio': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      'força': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'flexibilidade': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
      'velocidade': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      'agilidade': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      'equilíbrio': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
      'coordenação': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      'futebol': 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=300&fit=crop',
      'vôlei': 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&h=300&fit=crop',
      'basquete': 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=300&fit=crop',
      'dança': 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=400&h=300&fit=crop',
      'yoga': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
      'pilates': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
      'ciclismo': 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
      'corrida': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      'caminhada': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      'natação': 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&h=300&fit=crop',
      'musculação': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'crossfit': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop'
    };

    const titleLower = title.toLowerCase();
    for (const [key, imageUrl] of Object.entries(imageMap)) {
      if (titleLower.includes(key)) {
        return imageUrl;
      }
    }

    // Imagem padrão para desafios
    return 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop';
  };

  // Dados mockados para detalhes do desafio
  const challengeDetails = {
    id: challenge?.id || 1,
    title: challenge?.title || 'Desafio de Resistência Cardio',
    description: 'Um desafio completo focado no desenvolvimento da resistência cardiovascular através de exercícios aeróbicos variados. Este desafio é ideal para quem quer melhorar sua condição física geral e aumentar a capacidade pulmonar.',
    rules: [
      'Realize pelo menos 30 minutos de exercício cardiovascular por dia',
      'Varie os tipos de exercícios (caminhada, corrida, ciclismo, dança)',
      'Mantenha a frequência cardíaca entre 60-80% da sua frequência máxima',
      'Registre cada sessão com foto ou vídeo de 30 segundos',
      'Não pule mais de 2 dias consecutivos',
      'Use roupas confortáveis e tênis adequados',
      'Hidrate-se adequadamente antes, durante e após os exercícios',
      'Respeite seus limites físicos e consulte um médico se necessário'
    ],
    startDate: '15 de Janeiro de 2025',
    endDate: '15 de Fevereiro de 2025',
    maxPoints: 500,
    participants: 127,
    difficulty: 'Intermediário',
    category: 'Cardiovascular',
    image: getChallengeImage(challenge?.title || 'Desafio de Resistência Cardio'),
    rewards: [
      'Certificado de conclusão',
      'Badge de resistência',
      'Desconto de 20% na próxima inscrição',
      'Pontos extras no ranking mensal'
    ]
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Iniciante':
        return theme.colors.success;
      case 'Intermediário':
        return theme.colors.warning;
      case 'Avançado':
        return theme.colors.error;
      default:
        return theme.colors.gray;
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleParticipate = () => {
    navigation.navigate('ChallengeParticipation', { 
      challenge: {
        id: challengeDetails.id,
        title: challengeDetails.title,
        description: challengeDetails.description,
        startDate: challengeDetails.startDate,
        endDate: challengeDetails.endDate,
        maxPoints: challengeDetails.maxPoints,
        rules: challengeDetails.rules
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={theme.colors.black} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Detalhes do Desafio</Text>
        </View>

        {/* Imagem do Desafio */}
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: challengeDetails.image }}
            style={styles.challengeImage}
            resizeMode="cover"
          />
        </View>

        {/* Informações Principais */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informações do Desafio</Text>
          
          <View style={styles.infoCard}>
            <Text style={styles.challengeTitle}>{challengeDetails.title}</Text>
            
            <View style={styles.infoRow}>
              <Ionicons name="fitness" size={20} color={theme.colors.primary} />
              <Text style={styles.infoLabel}>Categoria:</Text>
              <Text style={styles.infoValue}>{challengeDetails.category}</Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="trending-up" size={20} color={theme.colors.primary} />
              <Text style={styles.infoLabel}>Dificuldade:</Text>
              <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(challengeDetails.difficulty) }]}>
                <Text style={styles.difficultyText}>{challengeDetails.difficulty}</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="trophy" size={20} color={theme.colors.primary} />
              <Text style={styles.infoLabel}>Pontuação Máxima:</Text>
              <Text style={styles.infoValue}>{challengeDetails.maxPoints} pontos</Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="people" size={20} color={theme.colors.primary} />
              <Text style={styles.infoLabel}>Participantes:</Text>
              <Text style={styles.infoValue}>{challengeDetails.participants} alunos</Text>
            </View>
          </View>
        </View>

        {/* Descrição Completa */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📝 Descrição Completa</Text>
          
          <View style={styles.descriptionCard}>
            <Text style={styles.descriptionText}>{challengeDetails.description}</Text>
          </View>
        </View>

        {/* Regras */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 Regras do Desafio</Text>
          
          <View style={styles.rulesCard}>
            {challengeDetails.rules.map((rule, index) => (
              <View key={index} style={styles.ruleItem}>
                <Ionicons name="checkmark-circle" size={16} color={theme.colors.success} />
                <Text style={styles.ruleText}>{rule}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Datas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📅 Cronograma</Text>
          
          <View style={styles.datesCard}>
            <View style={styles.dateItem}>
              <Ionicons name="play-circle" size={20} color={theme.colors.success} />
              <View style={styles.dateInfo}>
                <Text style={styles.dateLabel}>Data de Início</Text>
                <Text style={styles.dateValue}>{challengeDetails.startDate}</Text>
              </View>
            </View>
            
            <View style={styles.dateItem}>
              <Ionicons name="stop-circle" size={20} color={theme.colors.error} />
              <View style={styles.dateInfo}>
                <Text style={styles.dateLabel}>Data de Término</Text>
                <Text style={styles.dateValue}>{challengeDetails.endDate}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Recompensas */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🏆 Recompensas</Text>
          
          <View style={styles.rewardsCard}>
            {challengeDetails.rewards.map((reward, index) => (
              <View key={index} style={styles.rewardItem}>
                <Ionicons name="gift" size={16} color={theme.colors.warning} />
                <Text style={styles.rewardText}>{reward}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Botão de Ação */}
        <View style={styles.actionContainer}>
          <TouchableOpacity 
            style={styles.participateButton} 
            onPress={handleParticipate}
            activeOpacity={0.8}
          >
            <Ionicons name="rocket" size={20} color={theme.colors.white} />
            <Text style={styles.participateButtonText}>Participar do Desafio</Text>
          </TouchableOpacity>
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
  imageContainer: {
    height: 200,
    marginHorizontal: theme.spacing.lg,
    marginTop: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    overflow: 'hidden',
  },
  challengeImage: {
    width: '100%',
    height: '100%',
  },
  section: {
    paddingHorizontal: theme.spacing.lg,
    marginTop: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.fonts.boldLarge,
    color: theme.colors.black,
    marginBottom: theme.spacing.md,
  },
  infoCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.md,
  },
  challengeTitle: {
    ...theme.fonts.title,
    color: theme.colors.black,
    marginBottom: theme.spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  infoLabel: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginLeft: theme.spacing.sm,
    marginRight: theme.spacing.sm,
  },
  infoValue: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    flex: 1,
  },
  difficultyBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
  },
  difficultyText: {
    ...theme.fonts.caption,
    color: theme.colors.white,
    fontWeight: 'bold',
  },
  descriptionCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.md,
  },
  descriptionText: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    lineHeight: 22,
  },
  rulesCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.md,
  },
  ruleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  ruleText: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    marginLeft: theme.spacing.sm,
    flex: 1,
    lineHeight: 20,
  },
  datesCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.md,
  },
  dateItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  dateInfo: {
    marginLeft: theme.spacing.md,
    flex: 1,
  },
  dateLabel: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginBottom: theme.spacing.xs,
  },
  dateValue: {
    ...theme.fonts.body,
    color: theme.colors.gray,
  },
  rewardsCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.md,
  },
  rewardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  rewardText: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    marginLeft: theme.spacing.sm,
  },
  actionContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xl,
  },
  participateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.secondary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.sm,
  },
  participateButtonText: {
    ...theme.fonts.button,
    color: theme.colors.white,
    marginLeft: theme.spacing.sm,
  },
});
