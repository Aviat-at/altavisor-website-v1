'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import { useTheme } from '@mui/material/styles';
import { CenteredSectionLabel, AnimatedSection } from './SectionLabel';

type Period = 'Monthly' | 'Quarter' | 'Annual';

const periodLabel: Record<Period, string> = { Monthly: '/mo', Quarter: '/qtr', Annual: '/yr' };

const plans = [
  {
    icon: '🖥️', name: 'Starter Plan',
    prices: { Monthly: '$49', Quarter: '$129', Annual: '$199' },
    desc: 'For small businesses or startups looking to establish a strong online presence.',
    features: ['Premium UI/UX design', 'Up to 3 users', 'Basic web app (up to 10 pages)', 'Docker deployment', 'Email support'],
    featured: false,
  },
  {
    icon: '⚡', name: 'Professional Plan',
    prices: { Monthly: '$129', Quarter: '$349', Annual: '$599' },
    desc: 'For growing teams who need full-stack development, DevOps pipelines, and dedicated project management.',
    features: ['Full-stack web application', 'Up to 15 users', 'CI/CD pipeline setup', 'Cloud or bare metal deployment', 'Agile sprint management', 'Priority support & weekly demos'],
    featured: true,
  },
  {
    icon: '🏢', name: 'Enterprise Plan',
    prices: { Monthly: 'Custom', Quarter: 'Custom', Annual: 'Custom' },
    desc: 'For multi-location operations requiring custom ERP and dedicated infrastructure management.',
    features: ['Custom ERP development', 'Unlimited users & locations', 'Multi-tenant architecture', 'Dedicated DevOps engineer', 'SLA + 24/7 monitoring'],
    featured: false,
  },
];

export default function Pricing() {
  const [period, setPeriod] = useState<Period>('Monthly');
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const borderSubtle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  const featureText = isLight ? 'rgba(17,17,17,0.75)' : 'rgba(240,238,234,0.75)';
  const toggleBg = isLight ? '#ffffff' : '#131313';
  const toggleHover = isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.05)';
  const outlinedBorder = isLight ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.2)';

  return (
    <Box
      component="section"
      id="pricing"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: 'var(--to-section-alt)' }}
    >
      <Box sx={{ textAlign: 'center', mb: 2 }}>
        <CenteredSectionLabel>Pricing</CenteredSectionLabel>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 1.5 }}>
          Flexible Pricing Plans,<br />Tailored to You.
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 300, maxWidth: 520, mx: 'auto' }}>
          Choose from competitive plans designed to fit your business needs — whether you're a startup, growing team, or enterprise operation.
        </Typography>
      </Box>

      {/* Toggle */}
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <ButtonGroup
          variant="outlined"
          sx={{
            background: toggleBg,
            border: `1px solid ${borderSubtle}`,
            borderRadius: '8px',
            overflow: 'hidden',
            '& .MuiButtonGroup-grouped': { border: 'none', borderRadius: '0 !important' },
          }}
        >
          {(['Monthly', 'Quarter', 'Annual'] as Period[]).map((p) => (
            <Button
              key={p}
              onClick={() => setPeriod(p)}
              sx={{
                px: 2.5, py: 1,
                background: period === p ? 'var(--to-teal)' : 'transparent',
                color: period === p ? '#080808' : 'text.secondary',
                fontWeight: period === p ? 700 : 400,
                fontSize: '0.85rem',
                border: 'none !important',
                '&:hover': { background: period === p ? 'var(--to-teal)' : toggleHover },
                transition: 'all 0.2s',
              }}
            >
              {p === 'Annual' ? 'Annual (Save 50%)' : p}
            </Button>
          ))}
        </ButtonGroup>
      </Box>

      <Grid container spacing={2} alignItems="start">
        {plans.map((plan, i) => (
          <Grid item xs={12} md={4} key={plan.name}>
            <AnimatedSection delay={i * 100}>
              <Card
                sx={{
                  height: '100%',
                  overflow: 'hidden',
                  transform: plan.featured ? 'scale(1.03)' : 'none',
                  border: plan.featured ? '1px solid rgba(0,194,203,0.3)' : `1px solid ${borderSubtle}`,
                  transition: 'transform 0.3s',
                  '&:hover': { transform: plan.featured ? 'scale(1.03) translateY(-4px)' : 'translateY(-5px)' },
                }}
              >
                {/* Header */}
                <Box
                  sx={{
                    p: 3,
                    background: plan.featured ? 'linear-gradient(135deg, #06b6d4, #3b82f6)' : 'transparent',
                  }}
                >
                  <Typography sx={{ fontSize: '2rem', mb: 1.5 }}>{plan.icon}</Typography>
                  <Typography variant="h5" sx={{ mb: 0.75 }}>{plan.name}</Typography>
                  <Typography variant="body2" sx={{ color: plan.featured ? 'rgba(255,255,255,0.75)' : 'text.secondary', lineHeight: 1.6, fontSize: '0.82rem' }}>
                    {plan.desc}
                  </Typography>
                </Box>

                <CardContent sx={{ p: 3 }}>
                  {/* Price */}
                  <Box sx={{ pb: 2, mb: 2, borderBottom: `1px solid ${borderSubtle}` }}>
                    <Typography
                      sx={{
                        fontFamily: '"Syne", sans-serif',
                        fontSize: '2.6rem',
                        fontWeight: 800,
                        lineHeight: 1,
                      }}
                    >
                      {plan.prices[period]}
                      {plan.prices[period] !== 'Custom' && (
                        <Box component="span" sx={{ fontSize: '0.85rem', fontWeight: 400, color: 'text.secondary', ml: 0.5 }}>
                          {periodLabel[period]}
                        </Box>
                      )}
                    </Typography>
                  </Box>

                  {/* CTA */}
                  <Button
                    href="#contact"
                    fullWidth
                    variant={plan.featured ? 'contained' : 'outlined'}
                    sx={{
                      mb: 2.5,
                      ...(plan.featured
                        ? { background: 'var(--to-teal)', color: '#080808', '&:hover': { background: '#00a8b0' } }
                        : { borderColor: outlinedBorder, color: 'text.primary', '&:hover': { borderColor: 'var(--to-teal)', color: 'var(--to-teal)' } }),
                    }}
                  >
                    {plan.prices[period] === 'Custom' ? 'Contact Us' : 'Get Started'}
                  </Button>

                  {/* Features */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {plan.features.map((f) => (
                      <Box key={f} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                        <Typography sx={{ color: 'var(--to-teal)', fontWeight: 700, fontSize: '0.9rem', flexShrink: 0 }}>✓</Typography>
                        <Typography sx={{ fontSize: '0.84rem', color: featureText }}>{f}</Typography>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </AnimatedSection>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
