'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { CenteredSectionLabel } from './SectionLabel';

const pills = [
  'Free — no commitment',
  'Full project scoping included',
  'Honest fit assessment',
];

export default function DiscoveryCTA() {
  return (
    <Box
      component="section"
      id="discovery"
      sx={{
        py: { xs: 10, md: 16 },
        px: { xs: 2, md: '5vw' },
        background:
          'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(0,194,203,0.07) 0%, transparent 70%), #0e0e0e',
        textAlign: 'center',
      }}
    >
      <CenteredSectionLabel>Let&apos;s Talk</CenteredSectionLabel>

      <Typography
        variant="h2"
        sx={{
          fontSize: { xs: '2rem', md: '3.5rem' },
          maxWidth: 640,
          mx: 'auto',
          mb: 2.5,
          lineHeight: 1.1,
        }}
      >
        Start With a{' '}
        <Box
          component="span"
          sx={{
            background: 'linear-gradient(90deg, #00c2cb, #3b82f6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Free Discovery Call.
        </Box>
      </Typography>

      <Typography
        variant="body1"
        sx={{
          color: 'text.secondary',
          fontSize: '1.1rem',
          lineHeight: 1.8,
          maxWidth: 520,
          mx: 'auto',
          mb: 5,
          fontWeight: 400,
        }}
      >
        30 minutes. No sales deck, no pitch. Tell us about your project — we&apos;ll map out the right
        approach, scope what it takes to build it properly, and tell you honestly whether we&apos;re the right team.
      </Typography>

      <Stack
        direction="row"
        spacing={3}
        flexWrap="wrap"
        justifyContent="center"
        sx={{ mb: 5 }}
      >
        {pills.map((p) => (
          <Box key={p} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <CheckCircleOutlineIcon sx={{ fontSize: '1.1rem', color: '#00c2cb' }} />
            <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary' }}>{p}</Typography>
          </Box>
        ))}
      </Stack>

      <Button
        href="#contact"
        variant="contained"
        size="large"
        sx={{
          background: '#00c2cb',
          color: '#080808',
          fontWeight: 700,
          px: 5,
          py: 1.75,
          fontSize: '1rem',
          boxShadow: '0 0 40px rgba(0,194,203,0.25)',
          '&:hover': {
            background: '#00c2cb',
            boxShadow: '0 0 60px rgba(0,194,203,0.4)',
            transform: 'translateY(-3px)',
          },
          transition: 'all 0.25s',
          mb: 2,
        }}
      >
        Schedule a Discovery Call →
      </Button>

      <Box>
        <Typography
          component="a"
          href="mailto:hello@altavisor.com"
          sx={{
            fontSize: '0.875rem',
            color: 'text.secondary',
            textDecoration: 'underline',
            textUnderlineOffset: 3,
            transition: 'color 0.2s',
            '&:hover': { color: 'text.primary' },
          }}
        >
          Or email us at hello@altavisor.com
        </Typography>
      </Box>
    </Box>
  );
}
