import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Brand Colors - Modern Gradient Palette
export const brandColors = {
  primary: '#FF6B35', // Vibrant Orange
  secondary: '#1A1A1A', // Deep Black
  accent: '#FF8C42', // Light Orange
  gradient: {
    primary: ['#FF6B35', '#FF8C42'],
    secondary: ['#1A1A1A', '#2D2D2D'],
    accent: ['#FF8C42', '#FFA500'],
  },
  success: '#00D4AA', // Modern Green
  warning: '#FFB84D', // Modern Yellow
  error: '#FF6B6B', // Modern Red
  info: '#4ECDC4', // Modern Cyan
  purple: '#A78BFA', // Modern Purple
  pink: '#FF6B9D', // Modern Pink
};

// Light Theme - Modern Design
export const lightTheme = {
  colors: {
    primary: brandColors.primary,
    secondary: brandColors.secondary,
    accent: brandColors.accent,
    background: '#FAFAFA',
    surface: '#FFFFFF',
    card: '#FFFFFF',
    glass: 'rgba(255, 255, 255, 0.8)',
    text: '#1A1A1A',
    textSecondary: '#666666',
    textTertiary: '#999999',
    border: '#F0F0F0',
    divider: '#E8E8E8',
    success: brandColors.success,
    warning: brandColors.warning,
    error: brandColors.error,
    info: brandColors.info,
    purple: brandColors.purple,
    pink: brandColors.pink,
    overlay: 'rgba(0, 0, 0, 0.3)',
    shadow: 'rgba(0, 0, 0, 0.08)',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    round: 50,
  },
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: 'bold',
      lineHeight: 40,
    },
    h2: {
      fontSize: 28,
      fontWeight: 'bold',
      lineHeight: 36,
    },
    h3: {
      fontSize: 24,
      fontWeight: '600',
      lineHeight: 32,
    },
    h4: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 28,
    },
    h5: {
      fontSize: 18,
      fontWeight: '600',
      lineHeight: 24,
    },
    body1: {
      fontSize: 16,
      fontWeight: 'normal',
      lineHeight: 24,
    },
    body2: {
      fontSize: 14,
      fontWeight: 'normal',
      lineHeight: 20,
    },
    caption: {
      fontSize: 12,
      fontWeight: 'normal',
      lineHeight: 16,
    },
    button: {
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 24,
    },
  },
  shadows: {
    small: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4,
    },
    large: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 8,
    },
  },
  dimensions: {
    width,
    height,
  },
};

// Dark Theme - Modern Design
export const darkTheme = {
  ...lightTheme,
  colors: {
    ...lightTheme.colors,
    background: '#0A0A0A',
    surface: '#1A1A1A',
    card: '#2A2A2A',
    glass: 'rgba(42, 42, 42, 0.8)',
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    textTertiary: '#808080',
    border: '#3A3A3A',
    divider: '#2A2A2A',
    overlay: 'rgba(0, 0, 0, 0.7)',
    shadow: 'rgba(0, 0, 0, 0.3)',
  },
};

export type Theme = typeof lightTheme;
export type ThemeColors = typeof lightTheme.colors;
export type ThemeTypography = typeof lightTheme.typography; 