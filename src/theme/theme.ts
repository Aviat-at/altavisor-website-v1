import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#00c2cb' },
    secondary: { main: '#3b82f6' },
    background: { default: '#080808', paper: '#131313' },
    text: { primary: '#f0eeea', secondary: 'rgba(240,238,234,0.5)' },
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
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 14,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
            '&.Mui-focused fieldset': { borderColor: '#00c2cb' },
          },
        },
      },
    },
  },
});

export default theme;
