'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import SchemaRoundedIcon from '@mui/icons-material/SchemaRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import SectionLabel from './SectionLabel';
import InfoDialog, { type InfoDialogItem } from './InfoDialog';

const challenges = [
  {
    icon: <TuneRoundedIcon />,
    index: '01',
    title: 'Manual work is slowing down a good team.',
    desc: 'Replace repeatable data entry, validation, reporting, and operations work with software designed for how your team actually works.',
    link: 'Workflow automation',
    eyebrow: 'Workflow automation',
    details: [
      'Hours spent on data entry, document processing, compliance checks, report generation, or validation work often follow the same rules every time while still requiring a person to execute them.',
      'We map the workflow, automate the repeatable steps, and preserve human review where judgment or risk makes it valuable.',
    ],
    highlights: ['Workflow automation', 'AI integration', 'Human-in-the-loop verification'],
    color: 'var(--to-accent)',
    bg: 'var(--to-soft)',
  },
  {
    icon: <SchemaRoundedIcon />,
    index: '02',
    title: 'Every off-the-shelf tool almost fits.',
    desc: 'Build the internal platform, customer portal, or SaaS product that removes the workarounds and reflects your real business model.',
    link: 'Custom product engineering',
    eyebrow: 'Custom software',
    details: [
      'Generic products are designed for average workflows. That usually leaves real teams adapting their work to someone else’s assumptions and filling the gaps with spreadsheets.',
      'We build a product around your terminology, your users, your data model, and the edge cases that make the work specific.',
    ],
    highlights: ['Custom web app', 'Mobile app', 'ERP', 'SaaS platform'],
    color: 'var(--to-accent)',
    bg: 'var(--to-soft)',
  },
  {
    icon: <AutoAwesomeRoundedIcon />,
    index: '03',
    title: 'AI should do useful work, not just demo well.',
    desc: 'Put grounded AI into production with retrieval, structured tools, privacy-aware deployment, and human review where it matters.',
    link: 'Applied AI systems',
    eyebrow: 'Applied AI',
    details: [
      'A thin API wrapper is not the same as an AI system that stays grounded in your data, protects sensitive information, and behaves predictably in production.',
      'We design the retrieval pipeline, tool access, permissions, model strategy, and review path so AI can do useful work with appropriate controls.',
    ],
    highlights: ['RAG pipelines', 'MCP servers', 'Local AI deployment', 'Intelligent agents'],
    color: '#1f9277',
    bg: '#eaf8f1',
  },
];

export default function ProblemSolution() {
  const [selected, setSelected] = useState<InfoDialogItem | null>(null);

  return (
    <>
    <Box component="section" id="who-we-help" sx={{ px: { xs: 2, md: '5vw' }, py: { xs: 9, md: 15 }, background: 'var(--to-bg)' }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.9fr 1.1fr' }, gap: { xs: 3, md: 8 }, alignItems: 'end', mb: 6 }}>
        <Box>
          <SectionLabel>Where we create leverage</SectionLabel>
          <Typography variant="h2" sx={{ color: 'var(--to-ink)', fontSize: 'clamp(2.4rem, 5vw, 4.6rem)', lineHeight: 0.98 }}>
            Start with the real problem.
          </Typography>
        </Box>
        <Typography sx={{ color: 'var(--to-text)', fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.75, maxWidth: 620 }}>
          Good software is not a pile of features. It is a sharper way to run the work, a better experience for the people using it, and a system your team can trust after launch.
        </Typography>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
        {challenges.map((challenge) => (
          <Box
            key={challenge.index}
            onClick={() => setSelected({
              eyebrow: challenge.eyebrow,
              title: challenge.title,
              summary: challenge.desc,
              details: challenge.details,
              highlights: challenge.highlights,
              icon: challenge.icon,
              accent: challenge.color,
            })}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setSelected({
                  eyebrow: challenge.eyebrow,
                  title: challenge.title,
                  summary: challenge.desc,
                  details: challenge.details,
                  highlights: challenge.highlights,
                  icon: challenge.icon,
                  accent: challenge.color,
                });
              }
            }}
            sx={{
              p: { xs: 3, md: 3.5 },
              minHeight: 330,
              display: 'flex',
              flexDirection: 'column',
              borderRadius: '22px',
              cursor: 'pointer',
              background: 'var(--to-paper)',
              border: '1px solid var(--to-line)',
              transition: 'transform 220ms ease, box-shadow 220ms ease',
              '&:hover': { transform: 'translateY(-7px)', boxShadow: '0 22px 45px var(--to-shadow)' },
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
              <Box sx={{ width: 48, height: 48, display: 'grid', placeItems: 'center', borderRadius: '15px', color: challenge.color, background: challenge.bg }}>
                {challenge.icon}
              </Box>
              <Typography sx={{ color: '#89938f', fontSize: '0.82rem', fontWeight: 700, letterSpacing: '0.12em' }}>{challenge.index}</Typography>
            </Box>
            <Typography variant="h5" sx={{ color: 'var(--to-ink)', fontSize: '1.35rem', lineHeight: 1.24, mb: 1.5 }}>{challenge.title}</Typography>
            <Typography sx={{ color: 'var(--to-text)', fontSize: '1rem', lineHeight: 1.75, mb: 3 }}>{challenge.desc}</Typography>
            <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'center', gap: 0.5, color: challenge.color }}>
              <Typography sx={{ fontSize: '0.9rem', fontWeight: 700 }}>{challenge.link}</Typography>
              <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
    <InfoDialog item={selected} open={Boolean(selected)} onClose={() => setSelected(null)} />
    </>
  );
}
