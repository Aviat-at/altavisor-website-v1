'use client';
import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';

const stats = [
  { value: 2019, suffix: '', label: 'Shipping Production Software Since' },
  { value: 100, suffix: '%', label: 'Accuracy with Human-in-the-Loop Verification' },
  { value: 2, suffix: ' wks', label: 'To Your First Working Increment' },
  { value: 24, suffix: ' hrs', label: 'First Response — Guaranteed' },
];

function useCountUp(target: number, duration = 1800, triggered: boolean) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!triggered) return;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration, triggered]);

  return count;
}

function StatItem({ value, suffix, label, triggered }: { value: number; suffix: string; label: string; triggered: boolean }) {
  const count = useCountUp(value, 1800, triggered);
  return (
    <Box
      sx={{
        textAlign: 'center',
        px: { xs: 2, md: 4 },
        py: { xs: 3, md: 4 },
      }}
    >
      <Typography
        sx={{
          fontFamily: 'var(--font-syne), "Syne", sans-serif',
          fontSize: { xs: '2.8rem', md: '3.5rem' },
          fontWeight: 800,
          lineHeight: 1,
          background: 'linear-gradient(135deg, #00c2cb, #3b82f6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          mb: 1,
        }}
      >
        {count}{suffix}
      </Typography>
      <Typography
        sx={{
          fontSize: { xs: '0.8rem', md: '0.875rem' },
          color: 'text.secondary',
          fontWeight: 500,
          letterSpacing: '0.04em',
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const borderSubtle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  const borderFaint = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      component="section"
      sx={{
        background: isLight ? '#f1f0ee' : '#0e0e0e',
        borderTop: `1px solid ${borderFaint}`,
        borderBottom: `1px solid ${borderFaint}`,
      }}
    >
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
          '& > *:not(:last-child)': {
            borderRight: { xs: 'none', md: `1px solid ${borderSubtle}` },
          },
          '& > *:nth-of-type(odd)': {
            borderRight: { xs: `1px solid ${borderSubtle}`, md: 'none' },
          },
          '& > *:nth-of-type(1), & > *:nth-of-type(2)': {
            borderBottom: { xs: `1px solid ${borderSubtle}`, md: 'none' },
          },
          '& > *:nth-of-type(1)': {
            borderRight: { xs: `1px solid ${borderSubtle}`, md: `1px solid ${borderSubtle}` },
          },
          '& > *:nth-of-type(2)': {
            borderRight: { xs: 'none', md: `1px solid ${borderSubtle}` },
          },
          '& > *:nth-of-type(3)': {
            borderRight: { xs: `1px solid ${borderSubtle}`, md: `1px solid ${borderSubtle}` },
          },
        }}
      >
        {stats.map((s) => (
          <StatItem key={s.label} {...s} triggered={triggered} />
        ))}
      </Box>
    </Box>
  );
}
