'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Link from 'next/link';
import { useTheme } from '@mui/material/styles';

const links = ['Services', 'Work', 'Contact'];

export default function Footer() {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';

  return (
    <Box
      component="footer"
      sx={{
        background: isLight ? '#f9f8f6' : '#080808',
        borderTop: `1px solid ${isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
        px: { xs: 2, md: '5vw' },
        py: 4,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 2,
      }}
    >
      <Typography
        sx={{
          fontFamily: '"Syne", sans-serif',
          fontSize: '1.3rem',
          fontWeight: 800,
          background: 'linear-gradient(90deg, #00c2cb, #3b82f6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        Altavisor
      </Typography>

      <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>
        © {new Date().getFullYear()} Altavisor. Built in Waterloo, Ontario, Canada.
      </Typography>

      <Stack direction="row" spacing={3}>
        {links.map((l) => (
          <Link key={l} href={`#${l.toLowerCase()}`} style={{ textDecoration: 'none' }}>
            <Typography
              sx={{
                fontSize: '0.8rem',
                color: 'text.secondary',
                transition: 'color 0.2s',
                '&:hover': { color: '#00c2cb' },
              }}
            >
              {l}
            </Typography>
          </Link>
        ))}
      </Stack>
    </Box>
  );
}
