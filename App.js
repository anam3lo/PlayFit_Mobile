import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { LilitaOne_400Regular } from '@expo-google-fonts/lilita-one';
import { Roboto_400Regular, Roboto_500Medium } from '@expo-google-fonts/roboto';
import AppLoading from 'expo-app-loading';

// Importar navegação e contexto
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/contexts/AuthContext';
import { AgendaProvider } from './src/contexts/AgendaContext';

// Importar cores do tema
import { theme } from './src/assets/theme';


export default function App() {
  const [fontsLoaded] = useFonts({
    LilitaOne_400Regular,
    Roboto_400Regular,
    Roboto_500Medium,
  });

  if (!fontsLoaded) {
    return <AppLoading />;
  }

  return (
    <AuthProvider>
      <AgendaProvider>
        <StatusBar style="light" backgroundColor={theme.colors.primary} />
        <AppNavigator />
      </AgendaProvider>
    </AuthProvider>
  );
}
