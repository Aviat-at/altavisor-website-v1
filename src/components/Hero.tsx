'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { useTheme } from '@mui/material/styles';

const pills = [
  'Custom-built, not templated',
  'Full lifecycle: discovery to production',
  'AI built into every layer',
  'You own 100% of your code',
  '24-hour response guarantee',
];

export default function Hero() {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';

  return (
    <Box
      component="section"
      id="hero"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        px: { xs: 2, md: '5vw' },
        pt: '9rem',
        pb: '6rem',
        background: isLight
          ? 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(59,130,246,0.12) 0%, transparent 70%), #f9f8f6'
          : 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(59,130,246,0.18) 0%, transparent 70%), #080808',
      }}
    >
      {/* Badge */}
      <Chip
        label="3 Production Systems Shipped · Web, Mobile & AI · Since 2019 · Waterloo, ON"
        size="small"
        sx={{
          mb: 3,
          background: 'rgba(59,130,246,0.1)',
          border: '1px solid rgba(59,130,246,0.25)',
          color: '#00c2cb',
          fontWeight: 600,
          fontSize: '0.92rem',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          animation: 'fadeUp 0.7s 0.1s both',
          '@keyframes fadeUp': {
            from: { opacity: 0, transform: 'translateY(20px)' },
            to: { opacity: 1, transform: 'translateY(0)' },
          },
        }}
      />

      {/* Title */}
      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: '3rem', md: '5.5rem', lg: '6rem' },
          lineHeight: 1.0,
          maxWidth: 900,
          mb: 2.5,
          animation: 'fadeUp 0.8s 0.25s both',
        }}
      >
        Software Built for{' '}
        <Box
          component="span"
          sx={{
            background: 'linear-gradient(90deg, #00c2cb, #3b82f6, #7c3aed)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Your Specific Problem.
        </Box>
      </Typography>

      {/* Subtitle */}
      <Typography
        variant="body1"
        sx={{
          fontSize: '1.25rem',
          fontWeight: 900,
          lineHeight: 1.8,
          color: 'text.secondary',
          maxWidth: 980,
          mb: 4,
          animation: 'fadeUp 0.8s 0.4s both',
        }}
      >
        Most software doesn&apos;t fit your business because it wasn&apos;t built for your business.
        Altavisor designs and delivers custom web apps, mobile apps, and AI systems — engineered around
        exactly how you work — from the first discovery call through production deployment and long-term support.
      </Typography>

      {/* CTA Buttons */}
      <Stack
        direction="row"
        spacing={2}
        flexWrap="wrap"
        justifyContent="center"
        sx={{ animation: 'fadeUp 0.8s 0.55s both', mb: 4 }}
      >
        <Button
          href="#contact"
          variant="contained"
          size="large"
          sx={{
            background: '#00c2cb',
            color: '#080808',
            fontWeight: 700,
            boxShadow: '0 0 30px rgba(0,194,203,0.25)',
            '&:hover': {
              background: '#00c2cb',
              boxShadow: '0 0 50px rgba(0,194,203,0.4)',
              transform: 'translateY(-3px)',
            },
            transition: 'all 0.25s',
          }}
        >
          Start a Project →
        </Button>
        <Button
          href="#services"
          variant="outlined"
          size="large"
          sx={{
            borderColor: isLight ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.15)',
            color: 'text.primary',
            backdropFilter: 'blur(8px)',
            '&:hover': {
              borderColor: '#00c2cb',
              color: '#00c2cb',
              transform: 'translateY(-3px)',
            },
            transition: 'all 0.25s',
          }}
        >
          Explore Services
        </Button>
      </Stack>

      {/* Pills */}
      <Stack
        direction="row"
        spacing={3}
        flexWrap="wrap"
        justifyContent="center"
        sx={{ animation: 'fadeUp 0.8s 0.7s both', mb: 5 }}
      >
        {pills.map((p) => (
          <Box key={p} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <CheckCircleOutlineIcon sx={{ fontSize: '1.25rem', color: '#00c2cb' }} />
            <Typography sx={{ fontSize: '0.92rem', color: 'text.secondary' }}>{p}</Typography>
          </Box>
        ))}
      </Stack>

    </Box>
  );
}
