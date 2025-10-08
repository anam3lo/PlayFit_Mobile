import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar,
  Image,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAgenda } from '../contexts/AgendaContext';
import { theme } from '../assets/theme';

export default function ActivityDetailsScreen({ navigation, route }) {
  const { activity } = route.params || {};
  const { addActivity, isActivityAdded } = useAgenda();
  const [isAdded, setIsAdded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Função para gerar imagem baseada no título da atividade
  const getActivityImage = (title) => {
    const imageMap = {
      'futebol': 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=300&fit=crop',
      'vôlei': 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=400&h=300&fit=crop',
      'basquete': 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=300&fit=crop',
      'handebol': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'atletismo': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      'natação': 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&h=300&fit=crop',
      'musculação': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'força': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'cardio': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'alongamento': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
      'yoga': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
      'pilates': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop',
      'dança': 'https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=400&h=300&fit=crop',
      'ciclismo': 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop',
      'caminhada': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      'corrida': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      'crossfit': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'boxe': 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=300&fit=crop',
      'judo': 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=300&fit=crop',
      'karatê': 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=300&fit=crop',
      'capoeira': 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=400&h=300&fit=crop',
      'ginástica': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
      'tênis': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      'tênis de mesa': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      'badminton': 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
      'futsal': 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=300&fit=crop',
      'futebol de areia': 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=300&fit=crop',
      'vôlei de praia': 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=300&fit=crop',
      'surf': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop',
      'skate': 'https://images.unsplash.com/photo-1547036967-23d11baca5c3?w=400&h=300&fit=crop'
    };

    // Buscar imagem baseada no título
    const titleLower = title.toLowerCase();
    for (const [key, imageUrl] of Object.entries(imageMap)) {
      if (titleLower.includes(key)) {
        return imageUrl;
      }
    }

    // Imagem padrão para fitness
    return 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop';
  };

  // Dados mockados para detalhes da atividade
  const activityDetails = {
    id: activity?.id || 1,
    title: activity?.title || 'Treino de Força para Iniciantes',
    category: 'Musculação',
    difficulty: 'Iniciante',
    duration: '45 minutos',
    professor: {
      name: 'Prof. João Silva',
      avatar: 'JS'
    },
    date: '15 de Janeiro de 2025, 14:00',
    description: 'Aula focada no fortalecimento dos músculos superiores com foco em execução correta dos movimentos. Ideal para quem está começando na musculação e quer desenvolver uma base sólida.',
    objective: 'Melhorar força e resistência muscular, aprendendo a execução correta dos exercícios básicos.',
    equipment: ['Colchonete', 'Halteres leves (2-5kg)', 'Elástico de resistência', 'Garrafa de água'],
    exercises: [
      { name: 'Flexões', reps: '3x10', description: 'Fortalece peito, ombros e tríceps' },
      { name: 'Agachamentos', reps: '3x15', description: 'Trabalha pernas e glúteos' },
      { name: 'Prancha', reps: '2x30s', description: 'Fortalecimento do core' },
      { name: 'Remada com elástico', reps: '3x12', description: 'Fortalece costas e bíceps' },
      { name: 'Elevação lateral', reps: '3x10', description: 'Desenvolve ombros' }
    ],
    image: getActivityImage(activity?.title || 'Treino de Força para Iniciantes')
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

  useEffect(() => {
    if (activity?.id) {
      setIsAdded(isActivityAdded(activity.id));
    }
  }, [activity?.id, isActivityAdded]);

  const handleJoinActivity = async () => {
    if (isAdded) {
      Alert.alert('Aviso', 'Esta atividade já foi adicionada à sua agenda!');
      return;
    }

    setIsLoading(true);
    
    try {
      const activityData = {
        originalId: activityDetails.id,
        title: activityDetails.title,
        category: activityDetails.category,
        difficulty: activityDetails.difficulty,
        duration: activityDetails.duration,
        professor: activityDetails.professor,
        date: activityDetails.date,
        description: activityDetails.description,
        objective: activityDetails.objective,
        equipment: activityDetails.equipment,
        exercises: activityDetails.exercises,
        image: activityDetails.image
      };

      const success = await addActivity(activityData);
      
      if (success) {
        setIsAdded(true);
        Alert.alert(
          'Sucesso!', 
          'Atividade adicionada à sua agenda com sucesso!',
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack()
            }
          ]
        );
      } else {
        Alert.alert('Erro', 'Não foi possível adicionar a atividade. Tente novamente.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro inesperado. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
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
          <Text style={styles.headerTitle}>Detalhes da Atividade</Text>
        </View>

        {/* Imagem da Atividade */}
        <View style={styles.imageContainer}>
          {imageError ? (
            <View style={styles.fallbackImage}>
              <Ionicons name="fitness" size={60} color={theme.colors.primary} />
              <Text style={styles.fallbackText}>Imagem da Atividade</Text>
            </View>
          ) : (
            <Image 
              source={{ uri: activityDetails.image }}
              style={styles.activityImage}
              resizeMode="cover"
              onError={() => setImageError(true)}
            />
          )}
        </View>

        {/* Informações Principais */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informações Principais</Text>
          
          <View style={styles.infoCard}>
            <Text style={styles.activityTitle}>{activityDetails.title}</Text>
            
            <View style={styles.infoRow}>
              <Ionicons name="fitness" size={20} color={theme.colors.primary} />
              <Text style={styles.infoLabel}>Categoria:</Text>
              <Text style={styles.infoValue}>{activityDetails.category}</Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="trending-up" size={20} color={theme.colors.primary} />
              <Text style={styles.infoLabel}>Nível:</Text>
              <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(activityDetails.difficulty) }]}>
                <Text style={styles.difficultyText}>{activityDetails.difficulty}</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="time" size={20} color={theme.colors.primary} />
              <Text style={styles.infoLabel}>Duração:</Text>
              <Text style={styles.infoValue}>{activityDetails.duration}</Text>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="person" size={20} color={theme.colors.primary} />
              <Text style={styles.infoLabel}>Professor:</Text>
              <View style={styles.professorContainer}>
                <View style={styles.professorAvatar}>
                  <Text style={styles.professorAvatarText}>{activityDetails.professor.avatar}</Text>
                </View>
                <Text style={styles.professorName}>{activityDetails.professor.name}</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Ionicons name="calendar" size={20} color={theme.colors.primary} />
              <Text style={styles.infoLabel}>Data:</Text>
              <Text style={styles.infoValue}>{activityDetails.date}</Text>
            </View>
          </View>
        </View>

        {/* Descrição Detalhada */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 Descrição Detalhada</Text>
          
          <View style={styles.descriptionCard}>
            <Text style={styles.descriptionText}>{activityDetails.description}</Text>
            
            <View style={styles.objectiveContainer}>
              <Text style={styles.objectiveTitle}>Objetivo da aula:</Text>
              <Text style={styles.objectiveText}>{activityDetails.objective}</Text>
            </View>

            <View style={styles.equipmentContainer}>
              <Text style={styles.equipmentTitle}>Equipamentos necessários:</Text>
              {activityDetails.equipment.map((item, index) => (
                <View key={index} style={styles.equipmentItem}>
                  <Ionicons name="checkmark-circle" size={16} color={theme.colors.success} />
                  <Text style={styles.equipmentText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Conteúdo Visual - Exercícios */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🧩 Conteúdo da Aula</Text>
          
          <View style={styles.exercisesCard}>
            <Text style={styles.exercisesTitle}>Passo a passo dos exercícios:</Text>
            {activityDetails.exercises.map((exercise, index) => (
              <View key={index} style={styles.exerciseItem}>
                <View style={styles.exerciseNumber}>
                  <Text style={styles.exerciseNumberText}>{index + 1}</Text>
                </View>
                <View style={styles.exerciseContent}>
                  <Text style={styles.exerciseName}>{exercise.name}</Text>
                  <Text style={styles.exerciseReps}>{exercise.reps}</Text>
                  <Text style={styles.exerciseDescription}>{exercise.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Botão de Ação */}
        <View style={styles.actionContainer}>
          <TouchableOpacity 
            style={[
              styles.joinButton, 
              isAdded && styles.joinButtonAdded,
              isLoading && styles.joinButtonDisabled
            ]} 
            onPress={handleJoinActivity}
            activeOpacity={0.8}
            disabled={isLoading}
          >
            <Ionicons 
              name={isAdded ? "checkmark" : "play"} 
              size={20} 
              color={theme.colors.white} 
            />
            <Text style={styles.joinButtonText}>
              {isLoading 
                ? 'Adicionando...' 
                : isAdded 
                  ? 'Adicionado à Agenda' 
                  : 'Participar da Atividade'
              }
            </Text>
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
  activityImage: {
    width: '100%',
    height: '100%',
  },
  fallbackImage: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackText: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    marginTop: theme.spacing.sm,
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
  activityTitle: {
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
  professorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  professorAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  professorAvatarText: {
    ...theme.fonts.caption,
    color: theme.colors.white,
    fontWeight: 'bold',
  },
  professorName: {
    ...theme.fonts.body,
    color: theme.colors.gray,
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
    marginBottom: theme.spacing.md,
  },
  objectiveContainer: {
    marginBottom: theme.spacing.md,
  },
  objectiveTitle: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginBottom: theme.spacing.xs,
  },
  objectiveText: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    lineHeight: 20,
  },
  equipmentContainer: {
    marginTop: theme.spacing.sm,
  },
  equipmentTitle: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginBottom: theme.spacing.sm,
  },
  equipmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  equipmentText: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    marginLeft: theme.spacing.sm,
  },
  exercisesCard: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.md,
  },
  exercisesTitle: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginBottom: theme.spacing.md,
  },
  exerciseItem: {
    flexDirection: 'row',
    marginBottom: theme.spacing.md,
  },
  exerciseNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  exerciseNumberText: {
    ...theme.fonts.bold,
    color: theme.colors.white,
    fontSize: 14,
  },
  exerciseContent: {
    flex: 1,
  },
  exerciseName: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginBottom: theme.spacing.xs,
  },
  exerciseReps: {
    ...theme.fonts.body,
    color: theme.colors.primary,
    fontWeight: 'bold',
    marginBottom: theme.spacing.xs,
  },
  exerciseDescription: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    fontSize: 14,
  },
  actionContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xl,
  },
  joinButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.sm,
  },
  joinButtonText: {
    ...theme.fonts.button,
    color: theme.colors.white,
    marginLeft: theme.spacing.sm,
  },
  joinButtonAdded: {
    backgroundColor: theme.colors.success,
  },
  joinButtonDisabled: {
    backgroundColor: theme.colors.lightGray,
    opacity: 0.7,
  },
});
