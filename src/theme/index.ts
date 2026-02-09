export const theme = {
  colors: {
    background: '#F2F2F7',
    card: '#FFFFFF',
    text: {
      primary: '#000000',
      secondary: '#8E8E93',
      light: '#FFFFFF',
    },
    primary: '#000000',
    secondary: '#E5E5EA',
    accent: '#CCFF00',
    success: '#34C759',
    warning: '#FF9500',
    error: '#FF3B30',
    sale: '#FF3B30',
  },
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
  },
  borderRadius: {
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
  },
  typography: {
    h1: { fontSize: 32, fontWeight: 'bold' },
    h2: { fontSize: 24, fontWeight: 'bold' },
    h3: { fontSize: 18, fontWeight: '600' },
    body: { fontSize: 16, fontWeight: '400' },
    caption: { fontSize: 12, fontWeight: '500', letterSpacing: 1 },
  },
} as const;
