import { colors } from './colors';

export const theme = {
  colors,
  fonts: {
    // Títulos - Lilita One Regular
    title: {
      fontFamily: 'LilitaOne_400Regular',
      fontSize: 28,
      fontWeight: '400',
    },
    titleLarge: {
      fontFamily: 'LilitaOne_400Regular',
      fontSize: 32,
      fontWeight: '400',
    },
    titleMedium: {
      fontFamily: 'LilitaOne_400Regular',
      fontSize: 24,
      fontWeight: '400',
    },
    titleSmall: {
      fontFamily: 'LilitaOne_400Regular',
      fontSize: 20,
      fontWeight: '400',
    },
    
    // Textos comuns - Roboto Regular
    body: {
      fontFamily: 'Roboto_400Regular',
      fontSize: 16,
      fontWeight: '400',
    },
    bodyLarge: {
      fontFamily: 'Roboto_400Regular',
      fontSize: 18,
      fontWeight: '400',
    },
    bodyMedium: {
      fontFamily: 'Roboto_400Regular',
      fontSize: 16,
      fontWeight: '400',
    },
    bodySmall: {
      fontFamily: 'Roboto_400Regular',
      fontSize: 14,
      fontWeight: '400',
    },
    
    // Textos em negrito - Roboto Medium
    bold: {
      fontFamily: 'Roboto_500Medium',
      fontSize: 16,
      fontWeight: '500',
    },
    boldLarge: {
      fontFamily: 'Roboto_500Medium',
      fontSize: 18,
      fontWeight: '500',
    },
    boldMedium: {
      fontFamily: 'Roboto_500Medium',
      fontSize: 16,
      fontWeight: '500',
    },
    boldSmall: {
      fontFamily: 'Roboto_500Medium',
      fontSize: 14,
      fontWeight: '500',
    },
    
    // Textos especiais
    caption: {
      fontFamily: 'Roboto_400Regular',
      fontSize: 12,
      fontWeight: '400',
    },
    button: {
      fontFamily: 'Roboto_500Medium',
      fontSize: 16,
      fontWeight: '500',
    },
    buttonLarge: {
      fontFamily: 'Roboto_500Medium',
      fontSize: 18,
      fontWeight: '500',
    },
    buttonSmall: {
      fontFamily: 'Roboto_500Medium',
      fontSize: 14,
      fontWeight: '500',
    },
  },
  
  // Espaçamentos padronizados
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
  
  // Bordas padronizadas
  borderRadius: {
    sm: 5,
    md: 10,
    lg: 15,
    xl: 20,
    full: 999,
  },
  
  // Sombras padronizadas
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 3.84,
      elevation: 5,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.15,
      shadowRadius: 6,
      elevation: 8,
    },
  },
};
