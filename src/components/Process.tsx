'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { CenteredSectionLabel, AnimatedSection } from './SectionLabel';

const steps = [
  { icon: '🔍', num: '01', title: 'Discovery & Scoping', desc: "We deep-dive into your business, goals, and constraints to define a clear scope, tech stack, and roadmap together." },
  { icon: '🎯', num: '02', title: 'Architecture & Design', desc: "System architecture, database design, UI wireframes, and infrastructure decisions — all reviewed and approved by you." },
  { icon: '⚙️', num: '03', title: 'Agile Development', desc: "Two-week sprints with daily updates, weekly demos, and a shared backlog. You see progress every step of the way." },
  { icon: '🚢', num: '04', title: 'CI/CD Deployment', desc: "Automated pipelines push tested code to staging and production. Docker, Terraform, and cloud-agnostic delivery." },
  { icon: '📈', num: '05', title: 'Monitor & Scale', desc: "Post-launch monitoring, performance tuning, cost optimization, and ongoing support as your product grows." },
];

export default function Process() {
  return (
    <Box
      component="section"
      id="process"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: '#0e0e0e' }}
    >
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <CenteredSectionLabel>How We Work</CenteredSectionLabel>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 1.5 }}>
          Our Delivery Process
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 300, maxWidth: 520, mx: 'auto' }}>
          A transparent, agile workflow where you're involved at every stage — not just the beginning and end.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(5,1fr)' },
          gap: '1px',
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '16px',
          overflow: 'hidden',
        }}
      >
        {steps.map((s, i) => (
          <AnimatedSection key={s.num} delay={i * 80}>
            <Box
              sx={{
                background: '#131313',
                p: 3,
                height: '100%',
                transition: 'background 0.3s',
                '&:hover': { background: '#1a1a1a' },
              }}
            >
              <Typography sx={{ fontSize: '1.6rem', mb: 1.5 }}>{s.icon}</Typography>
              <Typography sx={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.1em', color: '#00c2cb', mb: 1.5, fontFamily: '"Syne", sans-serif' }}>
                {s.num}
              </Typography>
              <Typography variant="h6" sx={{ fontSize: '1rem', mb: 1, lineHeight: 1.3 }}>{s.title}</Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.65, fontSize: '0.8rem' }}>{s.desc}</Typography>
            </Box>
          </AnimatedSection>
        ))}
      </Box>
    </Box>
  );
}
