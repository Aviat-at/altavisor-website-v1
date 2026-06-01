'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import { useTheme } from '@mui/material/styles';
import { CenteredSectionLabel, AnimatedSection } from './SectionLabel';

const testimonials = [
  {
    grad: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    avatarGrad: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    initials: 'MK',
    quote: "Altavisor didn't just build our platform — they made us part of the process. Weekly demos, clear sprint goals, and zero surprises. The system they built cut our job dispatch time in half and it's been running without issues since launch.",
    name: 'Marcus K.',
    role: 'Operations Manager, PrintFast Toronto',
  },
  {
    grad: 'linear-gradient(135deg, #6366f1, #ec4899)',
    avatarGrad: 'linear-gradient(135deg, #6366f1, #ec4899)',
    initials: 'SP',
    quote: "They moved our entire stack to bare metal and cut our infrastructure bill by 60%. Performance was actually better. And because data never left our servers, we could finally meet the compliance requirements our enterprise clients demanded.",
    name: 'Sara P.',
    role: 'Head of Engineering, Studio Press Co.',
  },
  {
    grad: 'linear-gradient(135deg, #f97316, #eab308)',
    avatarGrad: 'linear-gradient(135deg, #f97316, #eab308)',
    initials: 'DL',
    quote: "I've worked with agencies before and the difference is night and day. With Altavisor you talk directly to the engineers — no account managers, no lost context. The software they built has been running clean for years with zero major incidents.",
    name: 'David L.',
    role: 'Founder, Lakeview Digital',
  },
];

export default function Testimonials() {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const borderHover = isLight ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.15)';
  const quoteColor = isLight ? 'rgba(17,17,17,0.7)' : 'rgba(240,238,234,0.75)';

  return (
    <Box
      component="section"
      id="testimonials"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: isLight ? '#f1f0ee' : '#0e0e0e' }}
    >
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <CenteredSectionLabel>Client Voices</CenteredSectionLabel>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>
          Trusted by Clients.<br />Measured in Results.
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {testimonials.map((t, i) => (
          <Grid item xs={12} md={4} key={t.name}>
            <AnimatedSection delay={i * 100}>
              <Card
                sx={{
                  height: '100%',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s',
                  '&:hover': { borderColor: borderHover },
                }}
              >
                <Box sx={{ height: 2, background: t.grad }} />
                <CardContent sx={{ p: 3 }}>
                  <Typography sx={{ color: '#fbbf24', letterSpacing: 2, fontSize: '0.85rem', mb: 1.5 }}>
                    ★★★★★
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: quoteColor, lineHeight: 1.8, mb: 2.5, fontSize: '0.875rem' }}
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
