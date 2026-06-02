import { createTheme } from '@mui/material/styles';

export function createAppTheme(mode: 'light' | 'dark') {
  const isLight = mode === 'light';

  return createTheme({
    palette: {
      mode,
      primary: { main: '#ef5b42' },
      secondary: { main: '#5147d9' },
      info: { main: '#00c2cb' },
      background: {
        default: isLight ? '#fbfaf6' : '#101815',
        paper: isLight ? '#ffffff' : '#18231f',
      },
      text: {
        primary: isLight ? '#18231f' : '#f8f5ee',
        secondary: isLight ? '#66706c' : '#a9b2ae',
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
            '--av-bg': '#fbfaf6',
            '--av-paper': '#ffffff',
            '--av-ink': '#18231f',
            '--av-text': '#66706c',
            '--av-muted': '#77807d',
            '--av-line': '#e9e5dc',
            '--av-line-strong': '#ddd9d0',
            '--av-soft': '#f2f0ea',
            '--av-soft-alt': '#f6f5f1',
            '--av-nav': 'rgba(251,250,246,0.92)',
            '--av-shadow': 'rgba(24,35,31,0.08)',
            '--av-visual': '#eeedff',
            '--av-action': '#18231f',
            '--av-action-hover': '#ef5b42',
            '--av-popup-text': '#3f4c47',
            '--av-popup-panel': '#f7f7f3',
            '--av-popup-line': '#e1e4df',
            '--av-popup-shadow': 'rgba(24,35,31,0.16)',
            '--av-teal': '#00c2cb',
            '--av-teal-bg': 'rgba(0,194,203,0.10)',
            '--av-section-alt': '#f6f5f1',
            '--av-section-deep': '#f2f0ea',
          },
          ':root[data-theme="dark"]': {
            '--av-bg': '#101815',
            '--av-paper': '#18231f',
            '--av-ink': '#f8f5ee',
            '--av-text': '#a9b2ae',
            '--av-muted': '#98a29e',
            '--av-line': 'rgba(255,255,255,0.12)',
            '--av-line-strong': 'rgba(255,255,255,0.18)',
            '--av-soft': '#15211e',
            '--av-soft-alt': '#1d2b27',
            '--av-nav': 'rgba(16,24,21,0.92)',
            '--av-shadow': 'rgba(0,0,0,0.24)',
            '--av-visual': '#252346',
            '--av-action': '#ef5b42',
            '--av-action-hover': '#d84a34',
            '--av-popup-text': '#c6cfcb',
            '--av-popup-panel': '#1d2b27',
            '--av-popup-line': 'rgba(255,255,255,0.12)',
            '--av-popup-shadow': 'rgba(0,0,0,0.42)',
            '--av-teal': '#00c2cb',
            '--av-teal-bg': 'rgba(0,194,203,0.08)',
            '--av-section-alt': '#0e0e0e',
            '--av-section-deep': '#111111',
          },
          body: { background: 'var(--av-bg)' },
          '::selection': { background: '#ef5b42', color: '#ffffff' },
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
            border: '1px solid var(--av-line)',
            borderRadius: 20,
            boxShadow: 'none',
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          root: {
            '& .MuiBackdrop-root': {
              backgroundColor: 'rgba(10,18,15,0.5)',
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
              background: 'var(--av-paper)',
              '&:hover fieldset': {
                borderColor: '#b8c0bc',
              },
              '&.Mui-focused fieldset': { borderColor: '#5147d9' },
            },
          },
        },
      },
    },
  });
}
