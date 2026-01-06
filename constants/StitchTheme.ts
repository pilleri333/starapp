export const StitchColors = {
  light: {
    primary: '#135bec',
    primaryDark: '#0e46b9',
    primaryLog: '#1373D9', // New: Training Log Primary
    background: '#f6f6f8',
    surface: '#ffffff',
    text: '#111318',
    textSecondary: '#6b7280', // gray-500
    border: '#f3f4f6', // gray-100
    accentYellow: '#fbbf24',
    accentYellowAlt: '#FFC107', // New: Training Log Yellow
    starYellow: '#FFD700', // New: Rewards Yellow
    iconBackground: '#eff6ff', // blue-50
    badgeBackground: '#fefce8', // yellow-50
    // Rewards Palette
    orangeLight: '#ffedd5', // orange-100
    orange: '#ea580c', // orange-600
    purpleLight: '#f3e8ff', // purple-100
    purple: '#9333ea', // purple-600
    blueLight: '#dbeafe', // blue-100
    blue: '#2563eb', // blue-600
    redLight: '#fee2e2', // red-100
    red: '#dc2626', // red-600
    secondary: '#6b7280', // gray-500 for secondary buttons
  },
  dark: {
    primary: '#135bec',
    primaryDark: '#0e46b9',
    primaryLog: '#1373D9', // New
    background: '#101622',
    surface: '#1a2230',
    text: '#ffffff',
    textSecondary: '#9ca3af', // gray-400
    border: '#1f2937', // gray-800
    accentYellow: '#fbbf24',
    accentYellowAlt: '#FFC107', // New
    starYellow: '#FFD700', // New
    iconBackground: 'rgba(19, 91, 236, 0.1)', // primary/10
    badgeBackground: 'rgba(113, 63, 18, 0.2)', // yellow-900/20
    // Rewards Palette Dark
    orangeLight: 'rgba(124, 45, 18, 0.3)', // orange-900/30
    orange: '#fb923c', // orange-400
    purpleLight: 'rgba(88, 28, 135, 0.3)', // purple-900/30
    purple: '#c084fc', // purple-400
    blueLight: 'rgba(30, 58, 138, 0.3)', // blue-900/30
    blue: '#60a5fa', // blue-400
    redLight: 'rgba(127, 29, 29, 0.3)', // red-900/30
    red: '#f87171', // red-400
    secondary: '#9ca3af', // gray-400 for secondary buttons
  },
};

export const StitchTypography = {
  fontFamily: 'Lexend',
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
  },
  weights: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  } as const, // Cast to const for TextStyle compatibility
};

export const StitchSpacing = {
  xs: 4,
  sm: 8,
  md: 12, // px-3
  lg: 16, // p-4
  xl: 20, // px-5
  xxl: 24,
  xxxl: 32,
};

export const StitchRadius = {
  sm: 6,
  md: 8, // rounded-md
  lg: 12, // rounded-xl (0.75rem)
  xl: 16, // rounded-2xl
  full: 9999,
};
