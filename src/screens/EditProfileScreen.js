import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar,
  TextInput,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { theme } from '../assets/theme';

export default function EditProfileScreen({ navigation }) {
  const { user, login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: user?.name || 'Alice Campos',
    email: user?.email || 'alice@escola.com',
    phone: '(11) 99999-9999',
    school: 'Escola Municipal São Paulo',
    grade: '9º Ano',
    birthDate: '15/03/2008',
    emergencyContact: 'Maria Campos - (11) 88888-8888'
  });

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSave = async () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      Alert.alert('Erro', 'Nome e e-mail são obrigatórios');
      return;
    }

    setIsLoading(true);
    
    try {
      // Simular atualização do perfil
      const updatedUser = {
        ...user,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        school: formData.school,
        grade: formData.grade,
        birthDate: formData.birthDate,
        emergencyContact: formData.emergencyContact
      };

      await login(updatedUser);
      
      Alert.alert('Sucesso', 'Perfil atualizado com sucesso!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar o perfil. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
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
          <Text style={styles.headerTitle}>Editar Perfil</Text>
        </View>

        {/* Formulário */}
        <View style={styles.formContainer}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informações Pessoais</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nome Completo *</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(value) => updateField('name', value)}
                placeholder="Digite seu nome completo"
                placeholderTextColor={theme.colors.lightGray}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>E-mail *</Text>
              <TextInput
                style={styles.input}
                value={formData.email}
                onChangeText={(value) => updateField('email', value)}
                placeholder="Digite seu e-mail"
                placeholderTextColor={theme.colors.lightGray}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Telefone</Text>
              <TextInput
                style={styles.input}
                value={formData.phone}
                onChangeText={(value) => updateField('phone', value)}
                placeholder="(11) 99999-9999"
                placeholderTextColor={theme.colors.lightGray}
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Data de Nascimento</Text>
              <TextInput
                style={styles.input}
                value={formData.birthDate}
                onChangeText={(value) => updateField('birthDate', value)}
                placeholder="DD/MM/AAAA"
                placeholderTextColor={theme.colors.lightGray}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informações Escolares</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Escola</Text>
              <TextInput
                style={styles.input}
                value={formData.school}
                onChangeText={(value) => updateField('school', value)}
                placeholder="Nome da sua escola"
                placeholderTextColor={theme.colors.lightGray}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Série/Ano</Text>
              <TextInput
                style={styles.input}
                value={formData.grade}
                onChangeText={(value) => updateField('grade', value)}
                placeholder="Ex: 9º Ano"
                placeholderTextColor={theme.colors.lightGray}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contato de Emergência</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nome e Telefone</Text>
              <TextInput
                style={styles.input}
                value={formData.emergencyContact}
                onChangeText={(value) => updateField('emergencyContact', value)}
                placeholder="Nome - (11) 99999-9999"
                placeholderTextColor={theme.colors.lightGray}
              />
            </View>
          </View>
        </View>

        {/* Botões de Ação */}
        <View style={styles.actionContainer}>
          <TouchableOpacity 
            style={[styles.saveButton, isLoading && styles.saveButtonDisabled]} 
            onPress={handleSave}
            activeOpacity={0.8}
            disabled={isLoading}
          >
            <Ionicons 
              name={isLoading ? "hourglass" : "checkmark"} 
              size={20} 
              color={theme.colors.white} 
            />
            <Text style={styles.saveButtonText}>
              {isLoading ? 'Salvando...' : 'Salvar Alterações'}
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
  formContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.fonts.boldLarge,
    color: theme.colors.black,
    marginBottom: theme.spacing.md,
  },
  inputGroup: {
    marginBottom: theme.spacing.md,
  },
  label: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginBottom: theme.spacing.xs,
  },
  input: {
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    ...theme.fonts.body,
    color: theme.colors.black,
  },
  actionContainer: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xl,
  },
  saveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  saveButtonDisabled: {
    backgroundColor: theme.colors.lightGray,
    opacity: 0.7,
  },
  saveButtonText: {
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
