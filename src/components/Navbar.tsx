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
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import Link from 'next/link';
import BrandLogo from './BrandLogo';
import { useThemeMode } from '@/theme/ThemeContext';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#projects' },
  { label: 'FAQ', href: '#faq' },
];

const sections = ['about', 'services', 'techstack', 'process', 'projects', 'faq', 'contact'];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const { mode, toggleTheme } = useThemeMode();
  const isLight = mode === 'light';

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActiveSection(id),
        { threshold: 0.3 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          color: 'var(--to-ink)',
          background: 'var(--to-nav)',
          backdropFilter: 'blur(18px)',
          borderBottom: '1px solid rgba(24,35,31,0.08)',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            height: '2px',
            background: 'var(--to-accent)',
            width: `${scrollProgress * 100}%`,
            transition: 'width 80ms linear',
            pointerEvents: 'none',
          }}
        />
        <Toolbar sx={{ minHeight: { xs: 72, md: 82 }, px: { xs: 2, md: '5vw' } }}>
          <Box component={Link} href="#hero" sx={{ textDecoration: 'none', flexGrow: 1 }}>
            <BrandLogo />
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: { md: 2.6, lg: 3.4 } }}>
            {navLinks.map((link) => {
              const active = activeSection === link.href.slice(1);
              return (
                <Link key={link.href} href={link.href} style={{ textDecoration: 'none' }}>
                  <Typography
                    sx={{
                      color: active ? 'var(--to-accent)' : 'var(--to-ink)',
                      fontSize: '0.98rem',
                      fontWeight: active ? 800 : 700,
                      transition: 'color 180ms ease',
                      '&:hover': { color: 'var(--to-accent)' },
                    }}
                  >
                    {link.label}
                  </Typography>
                </Link>
              );
            })}
            <IconButton
              onClick={toggleTheme}
              size="small"
              aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
              sx={{ color: 'var(--to-text)', '&:hover': { color: 'var(--to-ink)', background: 'var(--to-soft)' } }}
            >
              {isLight ? <DarkModeRoundedIcon fontSize="small" /> : <LightModeRoundedIcon fontSize="small" />}
            </IconButton>
            <Button
              href="#contact"
              variant="contained"
              endIcon={<ArrowOutwardRoundedIcon sx={{ fontSize: 16 }} />}
              sx={{
                ml: 0.5,
                color: '#ffffff',
                background: 'var(--to-action)',
                '&:hover': { background: 'var(--to-action-hover)' },
              }}
            >
              Start a project
            </Button>
          </Box>

          <IconButton
            onClick={() => setDrawerOpen(true)}
            sx={{ display: { xs: 'flex', md: 'none' }, color: 'var(--to-ink)' }}
            aria-label="Open navigation menu"
          >
            <MenuRoundedIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 286,
            background: 'var(--to-bg)',
            p: 2.5,
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <BrandLogo />
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <IconButton
              onClick={toggleTheme}
              aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
              sx={{ color: 'var(--to-text)' }}
            >
              {isLight ? <DarkModeRoundedIcon fontSize="small" /> : <LightModeRoundedIcon fontSize="small" />}
            </IconButton>
            <IconButton onClick={() => setDrawerOpen(false)} aria-label="Close menu" sx={{ color: 'var(--to-ink)' }}>
              <CloseRoundedIcon />
            </IconButton>
          </Box>
        </Box>
        <Stack spacing={0.5}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{ textDecoration: 'none' }}
              onClick={() => setDrawerOpen(false)}
            >
              <Typography sx={{ color: 'var(--to-ink)', fontSize: '1.08rem', fontWeight: 700, px: 1, py: 1.45 }}>
                {link.label}
              </Typography>
            </Link>
          ))}
        </Stack>
        <Button
          href="#contact"
          variant="contained"
          fullWidth
          onClick={() => setDrawerOpen(false)}
          sx={{ mt: 3, color: '#ffffff', background: 'var(--to-action)', '&:hover': { background: 'var(--to-action-hover)' } }}
        >
          Start a project
        </Button>
      </Drawer>
    </>
  );
}
