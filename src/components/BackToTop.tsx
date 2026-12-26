'use client';
import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import KeyboardArrowUpRoundedIcon from '@mui/icons-material/KeyboardArrowUpRounded';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.4);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 28,
        right: 24,
        zIndex: 1200,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 240ms ease, transform 240ms ease',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <IconButton
        onClick={scrollToTop}
        aria-label="Back to top"
        sx={{
          width: 44,
          height: 44,
          background: 'var(--to-paper)',
          border: '1px solid var(--to-line-strong)',
          color: 'var(--to-ink)',
          boxShadow: '0 4px 16px var(--to-shadow)',
          '&:hover': {
            background: '#B84F2D',
            color: '#ffffff',
            borderColor: '#B84F2D',
          },
          transition: 'background 200ms ease, color 200ms ease, border-color 200ms ease',
        }}
      >
        <KeyboardArrowUpRoundedIcon />
      </IconButton>
    </Box>
  );
}
