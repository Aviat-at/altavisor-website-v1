'use client';
import { useEffect, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import Stack from '@mui/material/Stack';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import Link from 'next/link';
import { useTheme } from '@mui/material/styles';
import { useThemeMode } from '@/theme/ThemeContext';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#projects' },
];

const sections = ['about', 'services', 'process', 'projects', 'pricing', 'contact'];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const theme = useTheme();
  const { mode, toggleTheme } = useThemeMode();
  const isLight = mode === 'light';

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const linkSx = (href: string) => {
    const id = href.replace('#', '');
    const isActive = activeSection === id;
    return {
      fontSize: '0.85rem',
      fontWeight: 500,
      color: isActive ? 'text.primary' : 'text.secondary',
      transition: 'color 0.2s',
      borderBottom: isActive ? '1px solid #00c2cb' : '1px solid transparent',
      paddingBottom: '2px',
      '&:hover': { color: 'text.primary' },
    };
  };

  const borderSubtle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: isLight ? 'rgba(249,248,246,0.85)' : 'rgba(8,8,8,0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: `1px solid ${borderSubtle}`,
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

          {/* Desktop links */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3, alignItems: 'center' }}>
            {navLinks.map((l) => (
              <Link key={l.label} href={l.href} style={{ textDecoration: 'none' }}>
                <Typography sx={linkSx(l.href)}>{l.label}</Typography>
              </Link>
            ))}
            <IconButton
              onClick={toggleTheme}
              size="small"
              aria-label="Toggle theme"
              sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
            >
              {isLight ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
            </IconButton>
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

          {/* Mobile hamburger */}
          <IconButton
            onClick={() => setDrawerOpen(true)}
            sx={{ display: { xs: 'flex', md: 'none' }, color: 'text.primary' }}
            aria-label="Open navigation menu"
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            background: isLight ? '#ffffff' : '#0e0e0e',
            borderLeft: `1px solid ${borderSubtle}`,
            p: 3,
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography
            sx={{
              fontFamily: '"Syne", sans-serif',
              fontWeight: 800,
              fontSize: '1.4rem',
              background: 'linear-gradient(90deg, #00c2cb, #3b82f6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Altavisor
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton
              onClick={toggleTheme}
              size="small"
              aria-label="Toggle theme"
              sx={{ color: 'text.secondary' }}
            >
              {isLight ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
            </IconButton>
            <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: 'text.secondary' }} aria-label="Close menu">
              <CloseIcon />
            </IconButton>
          </Box>
        </Box>

        <Stack spacing={1}>
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              style={{ textDecoration: 'none' }}
              onClick={() => setDrawerOpen(false)}
            >
              <Box
                sx={{
                  px: 2,
                  py: 1.5,
                  borderRadius: 2,
                  transition: 'background 0.2s',
                  '&:hover': { background: isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.05)' },
                }}
              >
                <Typography sx={{ fontSize: '1rem', fontWeight: 500, color: 'text.primary' }}>
                  {l.label}
                </Typography>
              </Box>
            </Link>
          ))}
        </Stack>

        <Button
          href="#contact"
          variant="contained"
          fullWidth
          onClick={() => setDrawerOpen(false)}
          sx={{
            mt: 4,
            background: '#00c2cb',
            color: '#080808',
            fontWeight: 700,
            py: 1.5,
            '&:hover': { background: '#00a8b0' },
          }}
        >
          Get Started
        </Button>
      </Drawer>
    </>
  );
}
