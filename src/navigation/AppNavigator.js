import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, ActivityIndicator } from 'react-native';

// Importar telas
import LoginScreen from '../screens/LoginScreen';
import AccessAccountScreen from '../screens/AccessAccountScreen';
import HomeScreen from '../screens/HomeScreen';
import AgendaScreen from '../screens/AgendaScreen';
import RankingScreen from '../screens/RankingScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ActivityDetailsScreen from '../screens/ActivityDetailsScreen';
import ChallengeDetailsScreen from '../screens/ChallengeDetailsScreen';
import ChallengeParticipationScreen from '../screens/ChallengeParticipationScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import ActivityHistoryScreen from '../screens/ActivityHistoryScreen';
import AchievementsScreen from '../screens/AchievementsScreen';

// Importar contexto e tema
import { useAuth } from '../contexts/AuthContext';
import { theme } from '../assets/theme';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Stack Navigator para Home
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="HomeMain" 
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="ActivityDetails" 
        component={ActivityDetailsScreen}
        options={{ 
          title: 'Detalhes da Atividade',
          headerShown: false 
        }}
      />
      <Stack.Screen 
        name="ChallengeDetails" 
        component={ChallengeDetailsScreen}
        options={{ 
          title: 'Detalhes do Desafio',
          headerShown: false 
        }}
      />
      <Stack.Screen 
        name="ChallengeParticipation" 
        component={ChallengeParticipationScreen}
        options={{ 
          title: 'Participar do Desafio',
          headerShown: false 
        }}
      />
    </Stack.Navigator>
  );
}

// Stack Navigator para Agenda
function AgendaStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="AgendaMain" 
        component={AgendaScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="ActivityDetails" 
        component={ActivityDetailsScreen}
        options={{ 
          title: 'Detalhes da Atividade',
          headerShown: false 
        }}
      />
    </Stack.Navigator>
  );
}

// Stack Navigator para Profile
function ProfileStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="ProfileMain" 
        component={ProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="EditProfile" 
        component={EditProfileScreen}
        options={{ 
          title: 'Editar Perfil',
          headerShown: false 
        }}
      />
      <Stack.Screen 
        name="ActivityHistory" 
        component={ActivityHistoryScreen}
        options={{ 
          title: 'Histórico de Atividades',
          headerShown: false 
        }}
      />
      <Stack.Screen 
        name="Achievements" 
        component={AchievementsScreen}
        options={{ 
          title: 'Conquistas',
          headerShown: false 
        }}
      />
    </Stack.Navigator>
  );
}

// Bottom Tab Navigator
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Agenda') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Ranking') {
            iconName = focused ? 'trophy' : 'trophy-outline';
          } else if (route.name === 'Perfil') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopColor: theme.colors.primary,
          borderTopWidth: 1,
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeStack}
        options={{ 
          title: 'Início',
          headerShown: false 
        }}
      />
      <Tab.Screen 
        name="Agenda" 
        component={AgendaStack}
        options={{ 
          title: 'Agenda',
          headerShown: false 
        }}
      />
      <Tab.Screen 
        name="Ranking" 
        component={RankingScreen}
        options={{ 
          title: 'Ranking',
          headerShown: false 
        }}
      />
      <Tab.Screen 
        name="Perfil" 
        component={ProfileStack}
        options={{ 
          title: 'Perfil',
          headerShown: false 
        }}
      />
    </Tab.Navigator>
  );
}

// Stack Navigator principal
function AppStack() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background }}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={{ marginTop: 16, fontSize: 16, color: theme.colors.gray }}>Carregando...</Text>
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <Stack.Screen name="MainTabs" component={MainTabs} />
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen 
            name="AccessAccount" 
            component={AccessAccountScreen}
            options={{ 
              title: 'Acesso',
              headerShown: true,
              headerStyle: {
                backgroundColor: theme.colors.primary,
              },
              headerTintColor: '#fff',
              headerTitleStyle: {
                fontWeight: 'bold',
              },
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <AppStack />
    </NavigationContainer>
  );
}