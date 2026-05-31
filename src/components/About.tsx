'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import SectionLabel, { AnimatedSection } from './SectionLabel';
import { blue } from '@mui/material/colors';

const values = [
  {
    num: '01',
    grad: 'linear-gradient(135deg, #6366f1, #ec4899)',
    title: 'Founded with Innovation in Mind',
    desc: 'We started with a deep passion for technology and a vision to craft high-performance web and cloud solutions that empower businesses of all sizes.',
  },
  {
    num: '02',
    grad: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    title: 'Excellence in Web & Cloud Development',
    desc: 'Years of delivering production systems — from legacy ERP to modern multi-tenant SaaS platforms — give us the depth to build what matters.',
  },
  {
    num: '03',
    grad: 'linear-gradient(135deg, #f97316, #eab308)',
    title: 'Empowering Businesses Through Technology',
    desc: 'We cut cloud costs, improve reliability, and bring data sovereignty back to clients — whether on cloud, hybrid, or bare-metal infrastructure.',
  },
  {
    num: '04',
    grad: 'linear-gradient(135deg, #7c3aed, #6366f1)',
    title: 'Commitment to Quality and Agile Growth',
    desc: 'We follow agile methodologies and keep clients as active project members — not passive recipients. Sprints, retros, and continuous delivery keep progress real.',
  },
  {
    num: '05',
    grad: 'linear-gradient(135deg, #10b981, #06b6d4)',
    title: 'Security, Reliability & Data Ownership',
    desc: 'Every architecture decision prioritizes data security and fault tolerance. Your infrastructure, your data — with enterprise-grade reliability baked in from day one.',
  },
];

export default function About() {
  return (
    <Box
      component="section"
      id="about"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: '#0e0e0e' }}
    >
      <Grid container spacing={6} alignItems="center" sx={{ mb: 6 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" sx={{ color: '#3b82f6' }}>Who We Are?</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>
            Building the Future,<br />One Commit at a Time.
          </Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, fontWeight: 300 }}>
            Altavisor is a software development and DevOps consultancy based in Waterloo, Ontario.
            We partner with businesses as active project members — not just vendors — to deliver
            scalable, production-grade solutions across any infrastructure.
          </Typography>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        {values.map((v, i) => (
          <Grid item xs={12} sm={6} md={i < 3 ? 4 : 6} key={v.num}>
            <AnimatedSection delay={i * 80}>
              <Card
                sx={{
                  height: '100%',
                  background: '#131313',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.3s, border-color 0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    borderColor: 'rgba(255,255,255,0.15)',
                  },
                  '&::after': {
                    content: `"${v.num}"`,
                    position: 'absolute',
                    bottom: '1rem',
                    right: '1.5rem',
                    fontFamily: '"Syne", sans-serif',
                    fontSize: '3.5rem',
                    fontWeight: 800,
                    color: 'rgba(255,255,255,0.04)',
                    lineHeight: 1,
                    pointerEvents: 'none',
                  },
                }}
              >
                <Box sx={{ height: 3, background: v.grad }} />
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h5" sx={{ fontSize: '1.1rem', mb: 1 }}>
                    {v.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                    {v.desc}
                  </Typography>
                </CardContent>
              </Card>
            </AnimatedSection>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
