'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import { CenteredSectionLabel, AnimatedSection } from './SectionLabel';

const testimonials = [
  {
    grad: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    avatarGrad: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    initials: 'MK',
    quote: "Altavisor didn't just build our platform — they made us part of the process. Weekly demos, clear sprint goals, and zero surprises. The Workwise system cut our job dispatch time in half.",
    name: 'Marcus K.',
    role: 'Production Manager, PrintFast Toronto',
  },
  {
    grad: 'linear-gradient(135deg, #6366f1, #ec4899)',
    avatarGrad: 'linear-gradient(135deg, #6366f1, #ec4899)',
    initials: 'SP',
    quote: "They deployed our entire stack on bare metal and cut our AWS bill by 60%. The performance was actually better. And data never left our servers — which was critical for us.",
    name: 'Sara P.',
    role: 'Operations Lead, Studio Press Co.',
  },
  {
    grad: 'linear-gradient(135deg, #f97316, #eab308)',
    avatarGrad: 'linear-gradient(135deg, #f97316, #eab308)',
    initials: 'DL',
    quote: "I've worked with agencies before and the difference is night and day. Altavisor feels like an extension of our own team. The ERP they built has been running clean for years.",
    name: 'David L.',
    role: 'Owner, Lakeview Digital Print',
  },
];

export default function Testimonials() {
  return (
    <Box
      component="section"
      id="testimonials"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: '#0e0e0e' }}
    >
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <CenteredSectionLabel>Client Voices</CenteredSectionLabel>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>
          Trusted by Clients,<br />Proven by Results.
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {testimonials.map((t, i) => (
          <Grid item xs={12} md={4} key={t.name}>
            <AnimatedSection delay={i * 100}>
              <Card
                sx={{
                  height: '100%',
                  background: '#131313',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s',
                  '&:hover': { borderColor: 'rgba(255,255,255,0.15)' },
                }}
              >
                <Box sx={{ height: 2, background: t.grad }} />
                <CardContent sx={{ p: 3 }}>
                  <Typography sx={{ color: '#fbbf24', letterSpacing: 2, fontSize: '0.85rem', mb: 1.5 }}>
                    ★★★★★
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'rgba(240,238,234,0.75)', lineHeight: 1.8, mb: 2.5, fontSize: '0.875rem' }}
                  >
                    {t.quote}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar
                      sx={{
                        width: 38, height: 38,
                        background: t.avatarGrad,
                        fontFamily: '"Syne", sans-serif',
                        fontWeight: 800, fontSize: '0.85rem',
                      }}
                    >
                      {t.initials}
                    </Avatar>
                    <Box>
                      <Typography sx={{ fontSize: '0.875rem', fontWeight: 600 }}>{t.name}</Typography>
                      <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>{t.role}</Typography>
                    </Box>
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
