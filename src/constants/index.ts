/**
 * Application Constants
 * Central location for all constant values
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: __DEV__ 
    ? 'http://localhost:3000/api' 
    : 'https://api.yourapp.com/api',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
};

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  THEME_MODE: 'theme_mode',
  LANGUAGE: 'language',
  CART: 'cart',
  RECENT_SEARCHES: 'recent_searches',
};

// App Configuration
export const APP_CONFIG = {
  APP_NAME: 'Restaurant QR Ordering',
  APP_VERSION: '1.0.0',
  SUPPORT_EMAIL: '[YOUR_SUPPORT_EMAIL]',
  SUPPORT_PHONE: '[YOUR_PHONE_NUMBER]',
  TERMS_URL: '[YOUR_TERMS_URL]',
  PRIVACY_URL: '[YOUR_PRIVACY_URL]',
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
};

// Order Configuration
export const ORDER_CONFIG = {
  TAX_RATE: 0.08, // 8%
  DELIVERY_FEE: 5.99,
  FREE_DELIVERY_THRESHOLD: 30,
  MIN_ORDER_AMOUNT: 10,
};

// Time Configuration
export const TIME_CONFIG = {
  ORDER_REFRESH_INTERVAL: 30000, // 30 seconds
  SESSION_TIMEOUT: 3600000, // 1 hour
};

// Validation Rules
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^\+?[\d\s-()]+$/,
  PASSWORD_MIN_LENGTH: 8,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
};

// Image Configuration
export const IMAGE_CONFIG = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  QUALITY: 0.8,
};

// QR Code Configuration
export const QR_CONFIG = {
  SCAN_DELAY: 2000,
  CAMERA_TYPE: 'back' as const,
};

// Animation Durations
export const ANIMATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  SERVER_ERROR: 'Server error. Please try again later.',
  UNAUTHORIZED: 'Please login to continue.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  QR_SCAN_ERROR: 'Invalid QR code. Please try again.',
  CART_EMPTY: 'Your cart is empty.',
  ORDER_FAILED: 'Failed to place order. Please try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Welcome back!',
  REGISTER_SUCCESS: 'Account created successfully!',
  ORDER_PLACED: 'Order placed successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  PASSWORD_RESET: 'Password reset email sent!',
};
