'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { useTheme } from '@mui/material/styles';
import SectionLabel, { AnimatedSection } from './SectionLabel';

const projects = [
  {
    icon: '⚙️',
    bg: 'linear-gradient(135deg, #0f172a, #1e40af)',
    cat: 'ERP · SaaS Platform', catColor: '#00c2cb',
    title: 'Workwise ERP',
    desc: 'Full-stack workforce and job management ERP for the printing industry. Multi-tenant, JWT auth, Stripe billing, and real-time dashboards.',
    outcome: 'Cut job dispatch time in half · Multi-tenant · Live in production',
    tags: ['Django', 'React', 'PostgreSQL', 'Docker', 'Celery'],
    details: {
      summary: 'A production-grade multi-tenant SaaS ERP built for printing and manufacturing operations — handling job dispatch, workforce scheduling, billing, and live dashboards in a single unified system.',
      features: [
        'Multi-tenant architecture — each company is fully isolated at the data level',
        'JWT auth with role-based access control across manager, floor worker, and executive roles',
        'Real-time job dispatch dashboards with live status updates via WebSockets',
        'Stripe billing with subscription management and automatic invoice generation',
        'Celery-powered background jobs for report generation and notification delivery',
        'Docker-based deployment with GitHub Actions CI/CD pipeline',
      ],
      stack: ['Django', 'React', 'PostgreSQL', 'Redis', 'Celery', 'Docker', 'Stripe', 'GitHub Actions'],
      status: 'Live in production',
    },
  },
  {
    icon: '🤖',
    bg: 'linear-gradient(135deg, #0a0a1a, #1e1b4b, #312e81)',
    cat: 'AI · Web App', catColor: '#a78bfa',
    title: 'MTR Validation System',
    desc: 'AI-powered document validation platform that automates extraction and verification of material compliance documents against ASTM/ASME chemical composition standards.',
    outcome: 'Hours of manual review → minutes per document · 264 validation rules · Any document format',
    tags: ['Python', 'Django', 'Next.js', 'Claude API', 'Docker'],
    details: {
      summary: 'Replaces manual QA effort for material compliance review. Accepts any MTR, Inspection Certificate, Mill Certificate, or Certificate of Compliance — extracts chemistry data using Claude Vision, then validates each element against loaded ASTM/ASME standards with a PASS/FAIL score per element.',
      features: [
        'Universal document support — PDF, JPEG, PNG, TIFF, BMP, WEBP up to 20 MB',
        'Claude Vision extracts chemistry from any layout without hardcoded parsers',
        'Regex fallback pipeline — works without an API key for standard MTR formats',
        'PASS/FAIL per element against ASTM/ASME standards (A105, A182, A312, A335, and more)',
        'Best-match scoring — automatically selects the highest-scoring standard group',
        'Color-coded Excel and PDF export reports for QA sign-off',
        'Paginated validation history with status filtering and search',
        'Standards management — import, view, and delete standard groups via Excel',
        '264 element rules covering Carbon Steel, Stainless Steel, Chrome-Moly, and ASME equivalents',
        'Docker-ready with separate dev and production environments',
      ],
      stack: ['Python 3.12', 'Django 6.0', 'Next.js 16', 'TypeScript', 'Claude API (claude-sonnet-4-6)', 'Tesseract OCR', 'pdfplumber', 'PostgreSQL', 'Docker', 'MUI v9', 'ReportLab', 'openpyxl'],
      status: 'Production ready',
    },
  },
  {
    icon: '🏭',
    bg: 'linear-gradient(135deg, #0f2417, #065f46)',
    cat: 'ERP · Legacy System', catColor: '#10b981',
    title: 'Print Shop ERP (2019)',
    desc: 'PHP-based production ERP built for a digital printing company. Running live in production for 5+ years with job tracking and billing.',
    outcome: '5+ years continuous uptime · Zero major incidents · Full job lifecycle tracked',
    tags: ['PHP', 'MySQL', 'Bootstrap', 'Production'],
    details: {
      summary: 'A custom-built production ERP for a digital printing company, live and actively used since 2019. Built before the Altavisor brand — this is the project that proved the team could ship and maintain real production software.',
      features: [
        'End-to-end job tracking from quote to delivery',
        'Billing and invoice generation for each completed job',
        'Inventory tracking for paper, ink, and consumables',
        'Staff-facing production queue with job priority management',
        'Customer order history and reprint workflow',
        'Running continuously in production for 5+ years with zero major incidents',
      ],
      stack: ['PHP', 'MySQL', 'Bootstrap', 'jQuery', 'Apache'],
      status: 'Live since 2019',
    },
  },
];

type Project = typeof projects[number];

export default function Projects() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const borderSubtle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  const borderHover = isLight ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.15)';
  const tagBg = isLight ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.06)';
  const tagBorder = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  const stackTagBg = isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.04)';
  const stackTagBorder = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';

  const handleOpen = (p: Project) => {
    setSelected(p);
    setOpen(true);
  };

  return (
    <Box
      component="section"
      id="projects"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: isLight ? '#f9f8f6' : '#080808' }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <SectionLabel>Featured Work</SectionLabel>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>
            Real Problems Solved.<br />Production Systems Running.
          </Typography>
        </Box>
        <Button
          href="#contact"
          variant="outlined"
          sx={{
            borderColor: borderHover,
            color: 'text.primary',
            fontSize: '0.85rem',
            '&:hover': { borderColor: '#00c2cb', color: '#00c2cb' },
          }}
        >
          Start a Project →
        </Button>
      </Box>

      <Grid container spacing={2}>
        {projects.map((p, i) => (
          <Grid item xs={12} md={4} key={p.title}>
            <AnimatedSection delay={i * 100}>
              <Card
                onClick={() => handleOpen(p)}
                sx={{
                  height: '100%',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'transform 0.3s, box-shadow 0.3s, border-color 0.3s',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
                    borderColor: borderHover,
                  },
                }}
              >
                {/* Dark gradient banner — kept dark intentionally as decorative project imagery */}
                <Box
                  sx={{
                    height: 160,
                    background: p.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '3rem',
                    position: 'relative',
                  }}
                >
                  {p.icon}
                  <Box
                    sx={{
                      position: 'absolute', top: 10, right: 10,
                      px: 1, py: 0.3, borderRadius: '20px',
                      fontSize: '0.65rem', fontWeight: 700,
                      background: 'rgba(0,0,0,0.5)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      color: '#00c2cb', letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {p.details.status}
                  </Box>
                </Box>
                <CardContent sx={{ p: 2.5 }}>
                  <Typography sx={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, color: p.catColor, mb: 0.5 }}>
                    {p.cat}
                  </Typography>
                  <Typography variant="h5" sx={{ fontSize: '1.1rem', mb: 0.75 }}>{p.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, fontSize: '0.83rem', mb: 1.25 }}>{p.desc}</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.25 }}>
                    <Typography sx={{ color: '#00c2cb', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0 }}>✓</Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: '#00c2cb', fontWeight: 500, lineHeight: 1.5 }}>{p.outcome}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1.5 }}>
                    {p.tags.map((t) => (
                      <Box
                        key={t}
                        sx={{
                          fontSize: '0.68rem', px: 1, py: 0.4,
                          background: tagBg,
                          border: `1px solid ${tagBorder}`,
                          borderRadius: '20px', color: 'text.secondary',
                        }}
                      >
                        {t}
                      </Box>
                    ))}
                  </Box>
                  <Typography sx={{ fontSize: '0.75rem', color: '#00c2cb', fontWeight: 600, letterSpacing: '0.04em' }}>
                    View details →
                  </Typography>
                </CardContent>
              </Card>
            </AnimatedSection>
          </Grid>
        ))}
      </Grid>

      {/* Detail Dialog */}
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            border: `1px solid ${borderSubtle}`,
            borderRadius: 3,
            m: { xs: 2, md: 4 },
          },
        }}
      >
        {selected && (
          <DialogContent sx={{ p: 0 }}>
            {/* Dark gradient banner — intentionally dark as project imagery */}
            <Box
              sx={{
                height: 120,
                background: selected.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '3rem',
                position: 'relative',
              }}
            >
              {selected.icon}
              <IconButton
                onClick={() => setOpen(false)}
                aria-label="Close"
                sx={{
                  position: 'absolute', top: 8, right: 8,
                  color: 'rgba(255,255,255,0.7)',
                  background: 'rgba(0,0,0,0.3)',
                  '&:hover': { background: 'rgba(0,0,0,0.5)' },
                }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>

            <Box sx={{ p: { xs: 3, md: 4 } }}>
              <Box sx={{ mb: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography sx={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600, color: selected.catColor }}>
                    {selected.cat}
                  </Typography>
                  <Box
                    sx={{
                      px: 1.25, py: 0.3, borderRadius: '20px',
                      fontSize: '0.65rem', fontWeight: 700,
                      border: '1px solid rgba(0,194,203,0.3)',
                      color: '#00c2cb', letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {selected.details.status}
                  </Box>
                </Box>
                <Typography variant="h4" sx={{ fontSize: { xs: '1.3rem', md: '1.6rem' }, lineHeight: 1.2, mb: 1.5 }}>
                  {selected.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8, fontSize: '0.9rem' }}>
                  {selected.details.summary}
                </Typography>
              </Box>

              <Typography sx={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 700, color: 'text.secondary', mb: 1.25 }}>
                Key Features
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75, mb: 3 }}>
                {selected.details.features.map((f) => (
                  <Box key={f} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                    <Typography sx={{ color: '#00c2cb', fontWeight: 700, fontSize: '0.85rem', flexShrink: 0, mt: '1px' }}>✓</Typography>
                    <Typography sx={{ fontSize: '0.83rem', color: 'text.secondary', lineHeight: 1.6 }}>{f}</Typography>
                  </Box>
                ))}
              </Box>

              <Box sx={{ pt: 2.5, borderTop: `1px solid ${borderSubtle}` }}>
                <Typography sx={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 700, color: 'text.secondary', mb: 1.25 }}>
                  Tech Stack
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                  {selected.details.stack.map((t) => (
                    <Box
                      key={t}
                      sx={{
                        px: 1.5, py: 0.4, borderRadius: '20px',
                        fontSize: '0.75rem', fontWeight: 500,
                        border: `1px solid ${stackTagBorder}`,
                        background: stackTagBg,
                        color: 'text.secondary',
                      }}
                    >
                      {t}
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </DialogContent>
        )}
      </Dialog>
    </Box>
  );
}
