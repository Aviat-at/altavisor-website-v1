import { createTheme } from '@mui/material/styles';

export function createAppTheme(mode: 'light' | 'dark') {
  const isLight = mode === 'light';

  return createTheme({
    palette: {
      mode,
      primary: { main: isLight ? '#00b8c0' : '#00c2cb' },
      secondary: { main: '#3b82f6' },
      background: {
        default: isLight ? '#f9f8f6' : '#080808',
        paper: isLight ? '#ffffff' : '#131313',
      },
      text: {
        primary: isLight ? '#111111' : '#f0eeea',
        secondary: isLight ? 'rgba(17,17,17,0.55)' : 'rgba(240,238,234,0.5)',
      },
    },
    typography: {
      fontFamily: 'var(--font-instrument-sans), "Instrument Sans", sans-serif',
      h1: { fontFamily: 'var(--font-syne), "Syne", sans-serif', fontWeight: 800, letterSpacing: '-2px' },
      h2: { fontFamily: 'var(--font-syne), "Syne", sans-serif', fontWeight: 800, letterSpacing: '-1px' },
      h3: { fontFamily: 'var(--font-syne), "Syne", sans-serif', fontWeight: 700 },
      h4: { fontFamily: 'var(--font-syne), "Syne", sans-serif', fontWeight: 700 },
      h5: { fontFamily: 'var(--font-syne), "Syne", sans-serif', fontWeight: 700 },
      h6: { fontFamily: 'var(--font-syne), "Syne", sans-serif', fontWeight: 600 },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '0.95rem',
            padding: '10px 24px',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: `1px solid ${isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: 14,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 8,
              '&:hover fieldset': {
                borderColor: isLight ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.3)',
              },
              '&.Mui-focused fieldset': { borderColor: isLight ? '#00b8c0' : '#00c2cb' },
            },
          },
        },
      },
    },
  });
}
