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

export default function ChallengeParticipationScreen({ navigation, route }) {
  const { challenge } = route.params || {};
  const { addActivity } = useAgenda();
  const [isLoading, setIsLoading] = useState(false);
  const [isParticipating, setIsParticipating] = useState(false);

  // Dados do desafio para adicionar à agenda
  const challengeData = {
    id: challenge?.id || 1,
    title: challenge?.title || 'Desafio de Resistência Cardio',
    category: 'Desafio',
    difficulty: 'Intermediário',
    duration: '30 dias',
    professor: {
      name: 'Sistema PlayFit',
      avatar: 'PF'
    },
    date: '15 de Janeiro de 2025 - 15 de Fevereiro de 2025',
    description: challenge?.description || 'Desafio completo focado no desenvolvimento da resistência cardiovascular.',
    objective: 'Melhorar a condição física geral e aumentar a capacidade pulmonar através de exercícios aeróbicos variados.',
    equipment: ['Roupas confortáveis', 'Tênis adequados', 'Garrafa de água', 'Cronômetro'],
    exercises: [
      { name: 'Caminhada', reps: '30 min/dia', description: 'Atividade cardiovascular de baixo impacto' },
      { name: 'Corrida', reps: '20 min/dia', description: 'Exercício aeróbico de alta intensidade' },
      { name: 'Ciclismo', reps: '25 min/dia', description: 'Fortalecimento das pernas e sistema cardiovascular' },
      { name: 'Dança', reps: '15 min/dia', description: 'Atividade divertida e energizante' }
    ],
    image: 'https://via.placeholder.com/300x200/84AEFF/FFFFFF?text=Desafio+Cardio',
    maxPoints: 500,
    startDate: '15 de Janeiro de 2025',
    endDate: '15 de Fevereiro de 2025',
    rules: [
      'Realize pelo menos 30 minutos de exercício cardiovascular por dia',
      'Varie os tipos de exercícios',
      'Mantenha a frequência cardíaca entre 60-80% da sua frequência máxima',
      'Registre cada sessão com foto ou vídeo',
      'Não pule mais de 2 dias consecutivos'
    ]
  };

  const handleConfirmParticipation = async () => {
    setIsLoading(true);
    
    try {
      const success = await addActivity(challengeData);
      
      if (success) {
        setIsParticipating(true);
        Alert.alert(
          'Parabéns! 🎉', 
          'Você foi inscrito no desafio com sucesso! Agora você pode acompanhar seu progresso na sua agenda.',
          [
            {
              text: 'Ver na Agenda',
              onPress: () => navigation.navigate('MainTabs', { screen: 'Agenda' })
            },
            {
              text: 'Voltar ao Início',
              onPress: () => navigation.navigate('MainTabs', { screen: 'Home' })
            }
          ]
        );
      } else {
        Alert.alert('Erro', 'Não foi possível inscrever você no desafio. Tente novamente.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro inesperado. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleGoToAgenda = () => {
    navigation.navigate('MainTabs', { screen: 'Agenda' });
  };

  const handleGoToHome = () => {
    navigation.navigate('MainTabs', { screen: 'Home' });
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
          <Text style={styles.headerTitle}>Participar do Desafio</Text>
        </View>

        {/* Status da Participação */}
        <View style={styles.statusContainer}>
          {isParticipating ? (
            <View style={styles.successContainer}>
              <Ionicons name="checkmark-circle" size={60} color={theme.colors.success} />
              <Text style={styles.successTitle}>Inscrição Confirmada!</Text>
              <Text style={styles.successMessage}>
                Você foi inscrito no desafio com sucesso. Boa sorte!
              </Text>
            </View>
          ) : (
            <View style={styles.confirmationContainer}>
              <Ionicons name="rocket" size={60} color={theme.colors.primary} />
              <Text style={styles.confirmationTitle}>Confirmar Participação</Text>
              <Text style={styles.confirmationMessage}>
                Você está prestes a participar do desafio. Confirme para continuar.
              </Text>
            </View>
          )}
        </View>

        {/* Resumo do Desafio */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resumo do Desafio</Text>
          
          <View style={styles.challengeCard}>
            <Image 
              source={{ uri: challengeData.image }}
              style={styles.challengeImage}
              resizeMode="cover"
            />
            
            <View style={styles.challengeInfo}>
              <Text style={styles.challengeTitle}>{challengeData.title}</Text>
              <Text style={styles.challengeDescription}>{challengeData.description}</Text>
              
              <View style={styles.challengeDetails}>
                <View style={styles.detailItem}>
                  <Ionicons name="calendar" size={16} color={theme.colors.primary} />
                  <Text style={styles.detailText}>
                    {challengeData.startDate} - {challengeData.endDate}
                  </Text>
                </View>
                
                <View style={styles.detailItem}>
                  <Ionicons name="trophy" size={16} color={theme.colors.primary} />
                  <Text style={styles.detailText}>
                    {challengeData.maxPoints} pontos máximos
                  </Text>
                </View>
                
                <View style={styles.detailItem}>
                  <Ionicons name="time" size={16} color={theme.colors.primary} />
                  <Text style={styles.detailText}>
                    {challengeData.duration}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Regras Importantes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Regras Importantes</Text>
          
          <View style={styles.rulesCard}>
            {challengeData.rules.slice(0, 3).map((rule, index) => (
              <View key={index} style={styles.ruleItem}>
                <Ionicons name="checkmark-circle" size={16} color={theme.colors.success} />
                <Text style={styles.ruleText}>{rule}</Text>
              </View>
            ))}
            <Text style={styles.moreRulesText}>
              ... e mais {challengeData.rules.length - 3} regras
            </Text>
          </View>
        </View>

        {/* Botões de Ação */}
        <View style={styles.actionContainer}>
          {isParticipating ? (
            <View style={styles.successActions}>
              <TouchableOpacity 
                style={styles.primaryButton} 
                onPress={handleGoToAgenda}
                activeOpacity={0.8}
              >
                <Ionicons name="calendar" size={20} color={theme.colors.white} />
                <Text style={styles.primaryButtonText}>Ver na Agenda</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.secondaryButton} 
                onPress={handleGoToHome}
                activeOpacity={0.8}
              >
                <Ionicons name="home" size={20} color={theme.colors.primary} />
                <Text style={styles.secondaryButtonText}>Voltar ao Início</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.confirmationActions}>
              <TouchableOpacity 
                style={[styles.confirmButton, isLoading && styles.confirmButtonDisabled]} 
                onPress={handleConfirmParticipation}
                activeOpacity={0.8}
                disabled={isLoading}
              >
                <Ionicons 
                  name={isLoading ? "hourglass" : "checkmark"} 
                  size={20} 
                  color={theme.colors.white} 
                />
                <Text style={styles.confirmButtonText}>
                  {isLoading ? 'Confirmando...' : 'Confirmar Participação'}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.cancelButton} 
                onPress={handleBack}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          )}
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
  statusContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xl,
    alignItems: 'center',
  },
  successContainer: {
    alignItems: 'center',
  },
  successTitle: {
    ...theme.fonts.title,
    color: theme.colors.success,
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  successMessage: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    textAlign: 'center',
    lineHeight: 22,
  },
  confirmationContainer: {
    alignItems: 'center',
  },
  confirmationTitle: {
    ...theme.fonts.title,
    color: theme.colors.primary,
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  confirmationMessage: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    textAlign: 'center',
    lineHeight: 22,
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
  challengeCard: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.md,
    overflow: 'hidden',
    ...theme.shadows.md,
  },
  challengeImage: {
    width: '100%',
    height: 150,
  },
  challengeInfo: {
    padding: theme.spacing.md,
  },
  challengeTitle: {
    ...theme.fonts.boldLarge,
    color: theme.colors.black,
    marginBottom: theme.spacing.sm,
  },
  challengeDescription: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    lineHeight: 20,
    marginBottom: theme.spacing.md,
  },
  challengeDetails: {
    gap: theme.spacing.sm,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    marginLeft: theme.spacing.sm,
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
  moreRulesText: {
    ...theme.fonts.caption,
    color: theme.colors.primary,
    fontStyle: 'italic',
    marginTop: theme.spacing.sm,
  },
  actionContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xl,
  },
  successActions: {
    gap: theme.spacing.md,
  },
  confirmationActions: {
    gap: theme.spacing.md,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.sm,
  },
  primaryButtonText: {
    ...theme.fonts.button,
    color: theme.colors.white,
    marginLeft: theme.spacing.sm,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.white,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    ...theme.shadows.sm,
  },
  secondaryButtonText: {
    ...theme.fonts.button,
    color: theme.colors.primary,
    marginLeft: theme.spacing.sm,
  },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.success,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    ...theme.shadows.sm,
  },
  confirmButtonDisabled: {
    backgroundColor: theme.colors.lightGray,
    opacity: 0.7,
  },
  confirmButtonText: {
    ...theme.fonts.button,
    color: theme.colors.white,
    marginLeft: theme.spacing.sm,
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
  },
  cancelButtonText: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    textDecorationLine: 'underline',
  },
});
