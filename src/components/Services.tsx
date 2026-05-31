'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import SectionLabel, { AnimatedSection } from './SectionLabel';

const services = [
  {
    icon: '🎨', tag: 'Design', tagColor: '#00c2cb',
    grad: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    title: 'UI/UX Design',
    desc: "We craft interfaces that boost engagement and drive conversions. Every screen is grounded in user research, accessibility, and your brand identity.",
    checks: ['Boost engagement and conversions', 'Scalable, research-backed design systems', 'Responsive across all devices'],
    iconBg: 'rgba(59,130,246,0.15)',
  },
  {
    icon: '💻', tag: 'Development', tagColor: '#a78bfa',
    grad: 'linear-gradient(135deg, #6366f1, #ec4899)',
    title: 'Web App Development',
    desc: "Full-stack web applications built with Django, React, and Next.js. From MVP to production-grade platforms with auth, APIs, and real-time features.",
    checks: ['Django REST & Next.js full-stack', 'JWT auth, RBAC, multi-tenant support', 'Stripe billing & payment integrations'],
    iconBg: 'rgba(139,92,246,0.15)',
  },
  {
    icon: '☁️', tag: 'Infrastructure', tagColor: '#f97316',
    grad: 'linear-gradient(135deg, #f97316, #eab308)',
    title: 'Cloud & Bare Metal DevOps',
    desc: "Delivery pipelines that work under any condition — AWS, hybrid cloud, or self-hosted bare metal. CI/CD, Docker, Terraform, and IaC that keeps costs down.",
    checks: ['Docker, Kubernetes, Terraform', 'Cloud cost reduction strategies', 'Bare metal & hybrid deployments'],
    iconBg: 'rgba(249,115,22,0.15)',
  },
  {
    icon: '🏭', tag: 'Enterprise', tagColor: '#7c3aed',
    grad: 'linear-gradient(135deg, #7c3aed, #6366f1)',
    title: 'ERP Systems',
    desc: "Custom ERP platforms for manufacturing, printing, and service industries. Job tracking, inventory, workforce scheduling, and billing — unified in one system.",
    checks: ['Industry-specific workflows', 'Live since 2019 in production', 'Multi-role, multi-location support'],
    iconBg: 'rgba(124,58,237,0.15)',
  },
  {
    icon: '🔒', tag: 'Security', tagColor: '#10b981',
    grad: 'linear-gradient(135deg, #10b981, #06b6d4)',
    title: 'Security & Reliability',
    desc: "Zero-compromise data security with audit-ready infrastructure. Backup strategies, encryption, compliance-ready architecture, and 24/7 monitoring.",
    checks: ['End-to-end encryption standards', 'Disaster recovery & backup pipelines', 'Compliance-ready infrastructure'],
    iconBg: 'rgba(16,185,129,0.15)',
  },
  {
    icon: '🚀', tag: 'Strategy', tagColor: '#ec4899',
    grad: 'linear-gradient(135deg, #6366f1, #ec4899)',
    title: 'Agile Project Delivery',
    desc: "We embed clients into every sprint. Transparent roadmaps, weekly demos, and a collaborative workflow that treats you as an active team member.",
    checks: ['Sprint planning & retrospectives', 'Client as active project member', 'Continuous delivery & fast iteration'],
    iconBg: 'rgba(236,72,153,0.15)',
  },
];

export default function Services() {
  return (
    <Box
      component="section"
      id="services"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: '#080808' }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6, flexWrap: 'wrap', gap: 3 }}>
        <Box>
          <SectionLabel>What We Deliver</SectionLabel>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>
            Innovative Solutions,<br />We Build the Future.
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, maxWidth: 360, fontWeight: 300 }}>
          From custom web development to seamless cloud integrations, we deliver high-performance digital products under any infrastructure condition.
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {services.map((s, i) => (
          <Grid item xs={12} md={6} key={s.title}>
            <AnimatedSection delay={i * 60}>
              <Card
                sx={{
                  height: '100%',
                  background: '#131313',
                  overflow: 'hidden',
                  position: 'relative',
                  transition: 'transform 0.3s, border-color 0.3s',
                  '&:hover': { transform: 'translateY(-4px)', borderColor: 'rgba(255,255,255,0.18)' },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: 0, left: 0, right: 0,
                    height: '2px',
                    background: s.grad,
                    opacity: 0,
                    transition: 'opacity 0.3s',
                  },
                  '&:hover::after': { opacity: 1 },
                }}
              >
                <CardContent sx={{ p: 3, display: 'flex', gap: 2.5, alignItems: 'flex-start' }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, color: s.tagColor, mb: 0.75 }}>
                      {s.tag}
                    </Typography>
                    <Typography variant="h5" sx={{ fontSize: '1.25rem', mb: 1 }}>{s.title}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 1.5 }}>{s.desc}</Typography>
                    {s.checks.map((c) => (
                      <Box key={c} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
                        <Typography sx={{ color: '#00c2cb', fontWeight: 700, fontSize: '0.9rem' }}>✓</Typography>
                        <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>{c}</Typography>
                      </Box>
                    ))}
                    <Typography
                      component="a"
                      href="#contact"
                      sx={{
                        display: 'inline-block', mt: 1.5, fontSize: '0.8rem',
                        color: 'text.secondary', textDecoration: 'underline',
                        textUnderlineOffset: 3, transition: 'color 0.2s',
                        '&:hover': { color: 'text.primary' },
                      }}
                    >
                      See More →
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      width: 52, height: 52, borderRadius: '12px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.5rem', flexShrink: 0, background: s.iconBg,
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    {s.icon}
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
