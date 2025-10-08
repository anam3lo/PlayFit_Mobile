import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AgendaContext = createContext({});

export const useAgenda = () => {
  const context = useContext(AgendaContext);
  if (!context) {
    throw new Error('useAgenda must be used within an AgendaProvider');
  }
  return context;
};

export const AgendaProvider = ({ children }) => {
  const [userActivities, setUserActivities] = useState([]);

  useEffect(() => {
    loadUserActivities();
  }, []);

  const loadUserActivities = async () => {
    try {
      const activities = await AsyncStorage.getItem('userActivities');
      if (activities) {
        setUserActivities(JSON.parse(activities));
      }
    } catch (error) {
      console.error('Erro ao carregar atividades do usuário:', error);
    }
  };

  const addActivity = async (activity) => {
    try {
      const newActivity = {
        ...activity,
        id: Date.now(), // ID único baseado no timestamp
        addedAt: new Date().toISOString(),
        status: 'Agendado'
      };

      const updatedActivities = [...userActivities, newActivity];
      setUserActivities(updatedActivities);
      
      await AsyncStorage.setItem('userActivities', JSON.stringify(updatedActivities));
      return true;
    } catch (error) {
      console.error('Erro ao adicionar atividade:', error);
      return false;
    }
  };

  const removeActivity = async (activityId) => {
    try {
      const updatedActivities = userActivities.filter(activity => activity.id !== activityId);
      setUserActivities(updatedActivities);
      
      await AsyncStorage.setItem('userActivities', JSON.stringify(updatedActivities));
      return true;
    } catch (error) {
      console.error('Erro ao remover atividade:', error);
      return false;
    }
  };

  const updateActivityStatus = async (activityId, newStatus) => {
    try {
      const updatedActivities = userActivities.map(activity => 
        activity.id === activityId 
          ? { ...activity, status: newStatus }
          : activity
      );
      setUserActivities(updatedActivities);
      
      await AsyncStorage.setItem('userActivities', JSON.stringify(updatedActivities));
      return true;
    } catch (error) {
      console.error('Erro ao atualizar status da atividade:', error);
      return false;
    }
  };

  const isActivityAdded = (activityId) => {
    return userActivities.some(activity => activity.originalId === activityId);
  };

  const value = {
    userActivities,
    addActivity,
    removeActivity,
    updateActivityStatus,
    isActivityAdded,
  };

  return (
    <AgendaContext.Provider value={value}>
      {children}
    </AgendaContext.Provider>
  );
};
