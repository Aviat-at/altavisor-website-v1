'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { useTheme } from '@mui/material/styles';
import { CenteredSectionLabel, AnimatedSection } from './SectionLabel';

const problems = [
  {
    icon: '⚙️',
    grad: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    iconBg: 'rgba(6,182,212,0.12)',
    title: 'Your team is doing manually what software should be doing',
    problem:
      'Hours spent on data entry, document processing, compliance checks, report generation, or validation work that follows the same rules every time — but still requires a human to execute it.',
    solution: 'Workflow Automation · AI Integration · Human-in-the-Loop Verification',
  },
  {
    icon: '💻',
    grad: 'linear-gradient(135deg, #6366f1, #ec4899)',
    iconBg: 'rgba(99,102,241,0.12)',
    title: 'No off-the-shelf tool fits your actual workflow',
    problem:
      "You've tried adapting your processes to someone else's software. It never quite fits. You end up with workarounds, spreadsheets filling the gaps, and a team frustrated by a tool that wasn't built for them.",
    solution: 'Custom Web App · Mobile App · ERP · SaaS Platform',
  },
  {
    icon: '🧠',
    grad: 'linear-gradient(135deg, #7c3aed, #3b82f6)',
    iconBg: 'rgba(124,58,237,0.12)',
    title: 'You want AI in your product or operations — done properly',
    problem:
      "You know AI should be part of what you build or how you operate. But an API call wrapped in a route handler isn't the same as AI that works reliably, stays grounded in your data, and doesn't expose your business to new risks.",
    solution: 'RAG Pipelines · MCP Servers · Local AI Deployment · Intelligent Agents',
  },
];

export default function ProblemSolution() {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const borderSubtle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  const borderHover = isLight ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.18)';

  return (
    <Box
      component="section"
      id="who-we-help"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: isLight ? '#f9f8f6' : '#080808' }}
    >
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <CenteredSectionLabel>Who We Help</CenteredSectionLabel>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 1.5 }}>
          If Your Business Has One of<br />These Problems, We Can Help.
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: 'text.secondary', fontWeight: 300, maxWidth: 520, mx: 'auto' }}
        >
          We don&apos;t try to be the right team for everyone. We are the right team for these specific problems.
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {problems.map((p, i) => (
          <Grid item xs={12} md={4} key={p.title}>
            <AnimatedSection delay={i * 80}>
              <Card
                sx={{
                  height: '100%',
                  overflow: 'hidden',
                  transition: 'transform 0.3s, border-color 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: borderHover,
                    boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
                  },
                }}
              >
                <Box sx={{ height: 3, background: p.grad }} />
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      width: 48, height: 48, borderRadius: '12px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.4rem', mb: 2,
                      background: p.iconBg,
                      border: `1px solid ${borderSubtle}`,
                    }}
                  >
                    {p.icon}
                  </Box>
                  <Typography variant="h5" sx={{ fontSize: '1.05rem', mb: 1.5, lineHeight: 1.35 }}>
                    {p.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 2.5, fontSize: '0.875rem' }}
                  >
                    {p.problem}
                  </Typography>
                  <Box sx={{ pt: 2, borderTop: `1px solid ${borderSubtle}` }}>
                    <Typography
                      sx={{
                        fontSize: '0.68rem', textTransform: 'uppercase',
                        letterSpacing: '0.1em', color: '#00c2cb', fontWeight: 600, mb: 0.75,
                      }}
                    >
                      How we solve it
                    </Typography>
                    <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary', lineHeight: 1.6 }}>
                      {p.solution}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </AnimatedSection>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ textAlign: 'center', mt: 5 }}>
        <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary' }}>
          Not sure which applies to you?{' '}
          <Typography
            component="a"
            href="#contact"
            sx={{
              color: '#00c2cb', fontWeight: 600, fontSize: '0.9rem',
              textDecoration: 'underline', textUnderlineOffset: 3,
              transition: 'opacity 0.2s',
              '&:hover': { opacity: 0.8 },
            }}
          >
            Tell us about your problem — we&apos;ll figure it out together.
          </Typography>
        </Typography>
      </Box>
    </Box>
  );
}
