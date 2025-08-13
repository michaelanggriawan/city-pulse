// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://app.ticketmaster.com/discovery/v2',
  API_KEY: 'GZFhEO2hY8w2iycX7uX4S71qdWdVxE4S', // Replace with your actual API key
  DEFAULT_CITY: 'New York',
  DEFAULT_KEYWORD: 'concert',
};

// Storage Keys
export const STORAGE_KEYS = {
  USER_DATA: 'user_data',
  FAVORITES: 'favorites',
  LANGUAGE: 'language',
  AUTH_TOKEN: 'auth_token',
};

// Colors
export const COLORS = {
  primary: '#007AFF',
  secondary: '#5856D6',
  background: '#F2F2F7',
  surface: '#FFFFFF',
  text: '#000000',
  textSecondary: '#8E8E93',
  border: '#C6C6C8',
  error: '#FF3B30',
  success: '#34C759',
  warning: '#FF9500',
  favorite: '#FF2D55',
};

// Theme
export const THEME = {
  light: {
    background: COLORS.background,
    surface: COLORS.surface,
    text: COLORS.text,
    textSecondary: COLORS.textSecondary,
    border: COLORS.border,
    primary: COLORS.primary,
  },
  dark: {
    background: '#000000',
    surface: '#1C1C1E',
    text: '#FFFFFF',
    textSecondary: '#8E8E93',
    border: '#38383A',
    primary: COLORS.primary,
  },
};

// Dimensions
export const DIMENSIONS = {
  padding: 16,
  margin: 16,
  borderRadius: 8,
  iconSize: 24,
  buttonHeight: 48,
};

// Animation
export const ANIMATION = {
  duration: 300,
  easing: 'ease-in-out',
};
