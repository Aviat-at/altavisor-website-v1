'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useEffect, useRef, useState } from 'react';

export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
      <Box sx={{ width: 24, height: 1, background: '#00c2cb' }} />
      <Typography
        sx={{
          fontSize: '0.72rem',
          textTransform: 'uppercase',
          letterSpacing: '0.18em',
          color: '#00c2cb',
          fontWeight: 600,
        }}
      >
        {children}
      </Typography>
    </Box>
  );
}

export function CenteredSectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <Typography
      sx={{
        fontSize: '0.72rem',
        textTransform: 'uppercase',
        letterSpacing: '0.18em',
        color: '#00c2cb',
        fontWeight: 600,
        mb: 1.5,
        textAlign: 'center',
      }}
    >
      {children}
    </Typography>
  );
}

export function AnimatedSection({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);   // ← true, not false
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setVisible(false);  // reset after mount so animation can trigger

    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      sx={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: mounted                           // ← no transition until mounted
          ? `opacity 0.6s ${delay}ms ease, transform 0.6s ${delay}ms ease`
          : 'none',
        height: '100%',
      }}
    >
      {children}
    </Box>
  );
}