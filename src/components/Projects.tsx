'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import SectionLabel, { AnimatedSection } from './SectionLabel';

const projects = [
  {
    icon: '⚙️',
    bg: 'linear-gradient(135deg, #0f172a, #1e40af)',
    cat: 'ERP · SaaS Platform', catColor: '#00c2cb',
    title: 'Workwise ERP',
    desc: 'Full-stack workforce and job management ERP for the printing industry. Multi-tenant, JWT auth, Stripe billing, and real-time dashboards.',
    tags: ['Django', 'React', 'PostgreSQL', 'Docker', 'Celery'],
  },
  {
    icon: '🍽️',
    bg: 'linear-gradient(135deg, #1a0533, #7c3aed)',
    cat: 'Web · E-Commerce', catColor: '#a78bfa',
    title: 'La Cuisine by Deshan',
    desc: 'Brand website and online ordering platform for a Sri Lankan authentic foods business. Custom CMS, menu management, and order flow.',
    tags: ['Next.js', 'Tailwind', 'Vercel', 'CMS'],
  },
  {
    icon: '🏭',
    bg: 'linear-gradient(135deg, #0f2417, #065f46)',
    cat: 'ERP · Legacy System', catColor: '#10b981',
    title: 'Print Shop ERP (2019)',
    desc: 'PHP-based production ERP built for a digital printing company. Running live in production for 5+ years with job tracking and billing.',
    tags: ['PHP', 'MySQL', 'Bootstrap', 'Production'],
  },
];

export default function Projects() {
  return (
    <Box
      component="section"
      id="projects"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: '#080808' }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <SectionLabel>Featured Work</SectionLabel>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>
            Production-Grade,<br />Proven in the Field.
          </Typography>
        </Box>
        <Button
          href="#contact"
          variant="outlined"
          sx={{
            borderColor: 'rgba(255,255,255,0.15)',
            color: 'text.primary',
            fontSize: '0.85rem',
            '&:hover': { borderColor: '#00c2cb', color: '#00c2cb' },
          }}
        >
          View All Work →
        </Button>
      </Box>

      <Grid container spacing={2}>
        {projects.map((p, i) => (
          <Grid item xs={12} md={4} key={p.title}>
            <AnimatedSection delay={i * 100}>
              <Card
                sx={{
                  height: '100%',
                  background: '#131313',
                  overflow: 'hidden',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 24px 60px rgba(0,0,0,0.5)' },
                }}
              >
                <Box
                  sx={{
                    height: 160,
                    background: p.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '3rem',
                  }}
                >
                  {p.icon}
                </Box>
                <CardContent sx={{ p: 2.5 }}>
                  <Typography sx={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, color: p.catColor, mb: 0.5 }}>
                    {p.cat}
                  </Typography>
                  <Typography variant="h5" sx={{ fontSize: '1.1rem', mb: 0.75 }}>{p.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, fontSize: '0.83rem' }}>{p.desc}</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1.5 }}>
                    {p.tags.map((t) => (
                      <Box
                        key={t}
                        sx={{
                          fontSize: '0.68rem', px: 1, py: 0.4,
                          background: 'rgba(255,255,255,0.06)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          borderRadius: '20px', color: 'text.secondary',
                        }}
                      >
                        {t}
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
