export const darkTheme = {
  id: 'dark',
  label: 'Dark',
  bg: 'radial-gradient(ellipse at top, #1a3a8a 0%, #0a1849 55%, #040a24 100%)',
  text: '#ffffff',
  textMuted: 'rgba(255,255,255,0.75)',
  accent: '#d4af37',
  accentLight: '#f4e4a1',
  accentDeep: '#b8941f',
  borderColor: '#d4af37',
  confettiColors: ['#d4af37', '#f4e4a1', '#e8c46e', '#ffffff'],
  scriptColor: '#f4e4a1',
  nameColor: '#e8c46e',
  nameShadow:
    '1px 2px 0 #b8941f, 2px 4px 6px rgba(0,0,0,0.5)',
  titleShadow: '1px 2px 0 #b8941f, 2px 4px 8px rgba(0,0,0,0.45)',
  capColor: 'rgba(255,255,255,0.06)',
};

export const lightTheme = {
  id: 'light',
  label: 'Light',
  bg: 'radial-gradient(ellipse at top, #fdfbf5 0%, #f5efe0 60%, #ebe2cc 100%)',
  text: '#0a1849',
  textMuted: 'rgba(10,24,73,0.7)',
  accent: '#b8941f',
  accentLight: '#d4af37',
  accentDeep: '#8b6f17',
  borderColor: '#b8941f',
  confettiColors: ['#b8941f', '#d4af37', '#0a1849', '#15296b'],
  scriptColor: '#0a1849',
  nameColor: '#b8941f',
  nameShadow: '1px 1px 0 rgba(184,148,31,0.4)',
  titleShadow: '1px 1px 0 rgba(184,148,31,0.35)',
  capColor: 'rgba(10,24,73,0.05)',
};

export const themes = { dark: darkTheme, light: lightTheme };
