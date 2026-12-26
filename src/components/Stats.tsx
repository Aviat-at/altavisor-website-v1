'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import InfoDialog, { type InfoDialogItem } from './InfoDialog';

const stats: (InfoDialogItem & { value: string; label: string })[] = [
  {
    value: '2019',
    label: 'Shipping production software since',
    eyebrow: 'Production experience',
    title: 'Built to keep working after launch.',
    summary: 'Our earliest production ERP has been running continuously since 2019.',
    details: ['We design for the years after launch: maintainable code, documented architecture, repeatable deployments, and direct support when the product evolves.'],
    highlights: ['Production-minded', 'Long-term support', 'Documented systems'],
    accent: 'var(--to-accent)',
  },
  {
    value: '2 weeks',
    label: 'To the first working increment',
    eyebrow: 'Delivery rhythm',
    title: 'See working software early.',
    summary: 'Projects move in focused two-week sprints with visible progress and a live staging environment.',
    details: ['A small first increment validates the direction quickly. You can respond to a working product, not wait months for a large reveal.'],
    highlights: ['Two-week sprints', 'Live staging', 'Direct feedback'],
    accent: 'var(--to-accent)',
  },
  {
    value: '24 hrs',
    label: 'First response guarantee',
    eyebrow: 'Responsiveness',
    title: 'A clear answer within one business day.',
    summary: 'Every new project conversation receives a first response within 24 hours.',
    details: ['That first reply is the start of a practical discussion: what problem you are solving, what information is still needed, and what a useful next step looks like.'],
    highlights: ['Fast first response', 'Practical next step', 'No sales script'],
    accent: '#1f9277',
  },
  {
    value: '100%',
    label: 'Your code, your infrastructure',
    eyebrow: 'Ownership',
    title: 'No lock-in hidden in the handoff.',
    summary: 'You own the codebase, the data, and the infrastructure created for your product.',
    details: ['Complete documentation, architecture notes, API references, and operational runbooks make the system understandable to your team and future engineers.'],
    highlights: ['Your code', 'Your data', 'Complete documentation'],
    accent: '#d98218',
  },
];

export default function Stats() {
  const [selected, setSelected] = useState<InfoDialogItem | null>(null);

  return (
    <>
      <Box component="section" sx={{ px: { xs: 2, md: '5vw' }, py: { xs: 3, md: 4 }, background: 'var(--to-paper)', borderTop: '1px solid var(--to-line)', borderBottom: '1px solid var(--to-line)' }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' } }}>
          {stats.map((stat, index) => (
            <Box
              key={stat.label}
              onClick={() => setSelected(stat)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setSelected(stat);
                }
              }}
              sx={{
                px: { xs: 1.5, md: 3 },
                py: { xs: 2, md: 2.5 },
                cursor: 'pointer',
                borderRight: { xs: index % 2 === 0 ? '1px solid var(--to-line)' : 'none', md: index < stats.length - 1 ? '1px solid var(--to-line)' : 'none' },
                borderBottom: { xs: index < 2 ? '1px solid var(--to-line)' : 'none', md: 'none' },
                transition: 'background 180ms ease',
                '&:hover': { background: 'var(--to-soft)' },
              }}
            >
              <Typography sx={{ color: 'var(--to-ink)', fontSize: { xs: '1.75rem', md: '2.5rem' }, fontWeight: 600, letterSpacing: '-0.07em', mb: 0.5 }}>
                {stat.value}
              </Typography>
              <Typography sx={{ color: 'var(--to-text)', fontSize: '0.9rem', lineHeight: 1.5, fontWeight: 600 }}>{stat.label}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
      <InfoDialog item={selected} open={Boolean(selected)} onClose={() => setSelected(null)} />
    </>
  );
}
