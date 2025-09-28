import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Image, 
  SafeAreaView,
  StatusBar 
} from 'react-native';
import { theme } from '../assets/theme';

export default function LoginScreen({ navigation }) {
  const handleStudentLogin = () => {
    navigation.navigate('AccessAccount', { userType: 'student' });
  };

  const handleTeacherLogin = () => {
    navigation.navigate('AccessAccount', { userType: 'teacher' });
  };

  const handleCreateAccount = () => {
    navigation.navigate('AccessAccount', { userType: 'create' });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      
      <View style={styles.content}>
        {/* Logo PlayFit */}
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>PlayFit</Text>
        </View>

        {/* Mascotes */}
        <View style={styles.mascotsContainer}>
          <Image 
            source={require("../../assets/PlayFit_Icons_Login.png")} 
            style={{ width: 200, height: 150, resizeMode: "contain", alignSelf: "center" }} 
          />
        </View>

        {/* Linha separadora */}
        <View style={styles.separator}></View>

        {/* Frase principal */}
        <View style={styles.sloganContainer}>
          <Text style={styles.slogan}>
            Movimente-se, aprenda, conquiste! PlayFit com você.
          </Text>
          <Text style={styles.subtitle}>
            Conectando alunos e professores através do movimento.
          </Text>
        </View>

        {/* Botões */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.studentButton]} 
            onPress={handleStudentLogin}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Logar como aluno</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.teacherButton]} 
            onPress={handleTeacherLogin}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Logar como professor</Text>
          </TouchableOpacity>
        </View>

        {/* Link para criar conta */}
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    width: 335,
    paddingTop: 91,
    paddingBottom: 109,
    paddingHorizontal: 20,
    flexDirection: 'column',
    alignItems: 'center',
    alignSelf: 'center',
    gap: 28,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    ...theme.fonts.titleLarge,
    color: theme.colors.black,
    fontSize: 80,
  },
  mascotsContainer: {
    alignItems: 'center',
  },
  separator: {
    height: 1,
    backgroundColor: theme.colors.gray,
    width: '100%',
  },
  sloganContainer: {
    alignItems: 'center',
  },
  slogan: {
    ...theme.fonts.title,
    color: theme.colors.black,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
    lineHeight: 32,
  },
  subtitle: {
    ...theme.fonts.body,
    color: theme.colors.gray,
    textAlign: 'center',
  },
  buttonsContainer: {
    width: '100%',
  },
  button: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  studentButton: {
    backgroundColor: theme.colors.primary,
  },
  teacherButton: {
    backgroundColor: theme.colors.secondary,
  },
  buttonText: {
    ...theme.fonts.button,
    color: theme.colors.white,
    fontSize: 16,
  },
  createAccountContainer: {
    alignItems: 'center',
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
