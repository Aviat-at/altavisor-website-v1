import { createTheme } from '@mui/material/styles';

export function createAppTheme(mode: 'light' | 'dark') {
  const isLight = mode === 'light';

  return createTheme({
    palette: {
      mode,
      primary: { main: '#B84F2D', contrastText: '#ffffff' },
      secondary: { main: '#F0B66E', contrastText: '#28171D' },
      info: { main: '#B84F2D' },
      background: {
        default: isLight ? '#FBF5EB' : '#231B18',
        paper: isLight ? '#ffffff' : '#28171D',
      },
      text: {
        primary: isLight ? '#28171D' : '#FBF5EB',
        secondary: isLight ? '#6B5556' : '#D8C8C5',
      },
    },
    typography: {
      fontFamily: 'var(--font-instrument-sans), "Instrument Sans", sans-serif',
      h1: { fontWeight: 600, letterSpacing: '-0.07em' },
      h2: { fontWeight: 600, letterSpacing: '-0.065em' },
      h3: { fontWeight: 600, letterSpacing: '-0.045em' },
      h4: { fontWeight: 600, letterSpacing: '-0.035em' },
      h5: { fontWeight: 600, letterSpacing: '-0.025em' },
      h6: { fontWeight: 600, letterSpacing: '-0.02em' },
      body1: { fontSize: '1.05rem', lineHeight: 1.75 },
      body2: { fontSize: '0.98rem', lineHeight: 1.7 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { scrollBehavior: 'smooth' },
          ':root': {
            '--to-bg': '#FBF5EB',
            '--to-paper': '#ffffff',
            '--to-accent': '#B84F2D',
            '--to-gold': '#F0B66E',
            '--to-ink': '#28171D',
            '--to-text': '#6B5556',
            '--to-muted': '#786361',
            '--to-line': '#E7D9CC',
            '--to-line-strong': '#D5C1B2',
            '--to-soft': '#F2E6D8',
            '--to-soft-alt': '#F7EDE1',
            '--to-nav': 'rgba(251,245,235,0.94)',
            '--to-shadow': 'rgba(40,23,29,0.08)',
            '--to-visual': '#F8E2CA',
            '--to-action': '#28171D',
            '--to-action-hover': '#B84F2D',
            '--to-popup-text': '#6B5556',
            '--to-popup-panel': '#FBF5EB',
            '--to-popup-line': '#E7D9CC',
            '--to-popup-shadow': 'rgba(40,23,29,0.16)',
            '--to-teal': '#B84F2D',
            '--to-teal-bg': 'rgba(184,79,45,0.10)',
            '--to-section-alt': '#F7EDE1',
            '--to-section-deep': '#F2E6D8',
          },
          ':root[data-theme="dark"]': {
            '--to-bg': '#231B18',
            '--to-paper': '#28171D',
            '--to-accent': '#F0B66E',
            '--to-gold': '#F0B66E',
            '--to-ink': '#FBF5EB',
            '--to-text': '#D8C8C5',
            '--to-muted': '#C2AFAB',
            '--to-line': 'rgba(255,255,255,0.12)',
            '--to-line-strong': 'rgba(255,255,255,0.18)',
            '--to-soft': '#302024',
            '--to-soft-alt': '#35252A',
            '--to-nav': 'rgba(35,27,24,0.94)',
            '--to-shadow': 'rgba(0,0,0,0.24)',
            '--to-visual': '#462C2A',
            '--to-action': '#B84F2D',
            '--to-action-hover': '#9C4024',
            '--to-popup-text': '#E5D8D0',
            '--to-popup-panel': '#35252A',
            '--to-popup-line': 'rgba(255,255,255,0.12)',
            '--to-popup-shadow': 'rgba(0,0,0,0.42)',
            '--to-teal': '#F0B66E',
            '--to-teal-bg': 'rgba(240,182,110,0.10)',
            '--to-section-alt': '#28171D',
            '--to-section-deep': '#231B18',
          },
          body: { background: 'var(--to-bg)' },
          'a:focus-visible, button:focus-visible': { outline: '2px solid var(--to-accent)', outlineOffset: 4 },
          '::selection': { background: '#B84F2D', color: '#ffffff' },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            textTransform: 'none',
            fontWeight: 700,
            fontSize: '1rem',
            lineHeight: 1.35,
            padding: '13px 24px',
            boxShadow: 'none',
            transition: 'background 180ms ease, color 180ms ease, border-color 180ms ease, transform 160ms ease, box-shadow 160ms ease',
            '&:not(:disabled):hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
            },
            '&:active': {
              transform: 'translateY(0)',
              boxShadow: 'none',
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            border: '1px solid var(--to-line)',
            borderRadius: 20,
            boxShadow: 'none',
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          root: {
            '& .MuiBackdrop-root': {
              backgroundColor: 'rgba(40,23,29,0.5)',
              backdropFilter: 'blur(7px)',
            },
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiInputLabel-root': {
              fontSize: '1rem',
            },
            '& .MuiInputBase-input': {
              fontSize: '1rem',
            },
            '& .MuiOutlinedInput-root': {
              borderRadius: 12,
              background: 'var(--to-paper)',
              '&:hover fieldset': {
                borderColor: '#B69A8D',
              },
              '&.Mui-focused fieldset': { borderColor: '#B84F2D' },
            },
          },
        },
      },
    },
  });
}
