import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar,
  TextInput,
  ScrollView,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { theme } from '../assets/theme';

export default function AccessAccountScreen({ navigation, route }) {
  const [email, setEmail] = useState('email@email.com');
  const [password, setPassword] = useState('123456');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleBack = () => {
    navigation.goBack();
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulação de login (sempre bem-sucedido)
      const userData = {
        id: 1,
        name: 'Alice Campos',
        email: email,
        type: 'student', // ou 'teacher' baseado no route.params
        avatar: 'AC'
      };

      const success = await login(userData);
      
      if (success) {
        // A navegação será feita automaticamente pelo AuthContext
        Alert.alert('Sucesso', 'Login realizado com sucesso!');
      } else {
        Alert.alert('Erro', 'Falha ao fazer login. Tente novamente.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Ocorreu um erro inesperado. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // Implementar login com Google
    console.log('Login com Google');
  };

  const handleFacebookLogin = () => {
    // Implementar login com Facebook
    console.log('Login com Facebook');
  };

  const handleForgotPassword = () => {
    // Implementar recuperação de senha
    console.log('Esqueceu a senha');
  };

  const handleCreateAccount = () => {
    // Navegar para tela de criação de conta
    console.log('Criar conta');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.white} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color={theme.colors.black} />
            </TouchableOpacity>
          </View>

          {/* Logo e Título */}
          <View style={styles.titleContainer}>
            <Text style={styles.logo}>PlayFit</Text>
            <Text style={styles.title}>Acesse sua conta</Text>
            <Text style={styles.subtitle}>Coloque seu e-mail e senha para logar</Text>
          </View>

          {/* Campos de Input */}
          <View style={styles.inputContainer}>
            {/* Campo E-mail */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>E-mail</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            {/* Campo Senha */}
            <View style={styles.inputGroup}>
              <View style={styles.passwordHeader}>
                <Text style={styles.inputLabel}>Senha</Text>
                <TouchableOpacity onPress={handleForgotPassword}>
                  <Text style={styles.forgotPasswordText}>Esqueceu sua senha?</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity 
                  onPress={togglePasswordVisibility}
                  style={styles.eyeButton}
                >
                  <Ionicons 
                    name={showPassword ? "eye-off" : "eye"} 
                    size={20} 
                    color={theme.colors.gray} 
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Botão Acessar Conta */}
          <TouchableOpacity 
            style={[styles.loginButton, isLoading && styles.loginButtonDisabled]} 
            onPress={handleLogin}
            activeOpacity={0.8}
            disabled={isLoading}
          >
            <Text style={styles.loginButtonText}>
              {isLoading ? 'Entrando...' : 'Acessar conta'}
            </Text>
          </TouchableOpacity>

          {/* Separador */}
          <View style={styles.separatorContainer}>
            <View style={styles.separatorLine} />
            <Text style={styles.separatorText}>Ou</Text>
            <View style={styles.separatorLine} />
          </View>

          {/* Botões de Login Social */}
          <View style={styles.socialButtonsContainer}>
            {/* Google */}
            <TouchableOpacity 
              style={styles.socialButton} 
              onPress={handleGoogleLogin}
              activeOpacity={0.8}
            >
              <View style={styles.googleIcon}>
                <Text style={styles.googleIconText}>G</Text>
              </View>
              <Text style={styles.socialButtonText}>Continue pelo Google</Text>
            </TouchableOpacity>

            {/* Facebook */}
            <TouchableOpacity 
              style={styles.socialButton} 
              onPress={handleFacebookLogin}
              activeOpacity={0.8}
            >
              <View style={styles.facebookIcon}>
                <Text style={styles.facebookIconText}>F</Text>
              </View>
              <Text style={styles.socialButtonText}>Continue pelo Facebook</Text>
            </TouchableOpacity>
          </View>

          {/* Link Criar Conta */}
          <TouchableOpacity 
            style={styles.createAccountContainer} 
            onPress={handleCreateAccount}
            activeOpacity={0.7}
          >
            <Text style={styles.createAccountText}>
              Ainda não tem uma conta? <Text style={styles.createAccountLink}>Crie agora!</Text>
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
    backgroundColor: theme.colors.white,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  header: {
    marginBottom: theme.spacing.lg,
  },
  backButton: {
    alignSelf: 'flex-start',
    padding: theme.spacing.sm,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing.xxl,
  },
  logo: {
    ...theme.fonts.titleLarge,
    color: theme.colors.black,
    fontSize: 32,
    marginBottom: theme.spacing.lg,
  },
  title: {
    ...theme.fonts.title,
    color: theme.colors.black,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: theme.spacing.xl,
  },
  inputGroup: {
    marginBottom: theme.spacing.lg,
  },
  inputLabel: {
    ...theme.fonts.bold,
    color: theme.colors.black,
    marginBottom: theme.spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
    borderRadius: theme.borderRadius.sm,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    fontSize: 16,
    backgroundColor: theme.colors.white,
  },
  passwordHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  forgotPasswordText: {
    ...theme.fonts.body,
    color: theme.colors.secondary,
    fontSize: 14,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.white,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    fontSize: 16,
  },
  eyeButton: {
    padding: theme.spacing.sm,
  },
  loginButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
    ...theme.shadows.sm,
  },
  loginButtonText: {
    ...theme.fonts.button,
    color: theme.colors.white,
    fontSize: 16,
  },
  loginButtonDisabled: {
    backgroundColor: theme.colors.lightGray,
    opacity: 0.7,
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.lightGray,
  },
  separatorText: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    marginHorizontal: theme.spacing.md,
    fontSize: 14,
  },
  socialButtonsContainer: {
    marginBottom: theme.spacing.xl,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.lightGray,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  googleIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4285F4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  googleIconText: {
    color: theme.colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  facebookIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#1877F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  facebookIconText: {
    color: theme.colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  socialButtonText: {
    ...theme.fonts.body,
    color: theme.colors.black,
    fontSize: 16,
  },
  createAccountContainer: {
    alignItems: 'center',
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  createAccountText: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    textAlign: 'center',
  },
  createAccountLink: {
    color: theme.colors.secondary,
    textDecorationLine: 'underline',
  },
});
