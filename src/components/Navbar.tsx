'use client';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from 'next/link';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#projects' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Navbar() {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: 'rgba(8,8,8,0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <Toolbar sx={{ px: { xs: 2, md: '5vw' }, justifyContent: 'space-between' }}>
        {/* Logo */}
        <Typography
          variant="h6"
          sx={{
            fontFamily: '"Syne", sans-serif',
            fontWeight: 800,
            fontSize: '1.8rem',
            background: 'linear-gradient(90deg, #00c2cb, #3b82f6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Altavisor
        </Typography>

        {/* Links */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3, alignItems: 'center' }}>
          {navLinks.map((l) => (
            <Link key={l.label} href={l.href} style={{ textDecoration: 'none' }}>
              <Typography
                sx={{
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  color: 'text.secondary',
                  transition: 'color 0.2s',
                  '&:hover': { color: 'text.primary' },
                }}
              >
                {l.label}
              </Typography>
            </Link>
          ))}
          <Button
            href="#contact"
            variant="contained"
            sx={{
              background: '#00c2cb',
              color: '#080808',
              fontWeight: 700,
              '&:hover': { background: '#00a8b0' },
            }}
          >
            Get Started
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
