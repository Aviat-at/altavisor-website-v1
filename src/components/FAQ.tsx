'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded';
import SectionLabel from './SectionLabel';

const faqs = [
  {
    q: 'Can you build a product from scratch?',
    a: 'Yes. Most engagements cover discovery, product design, development, deployment, and post-launch support. We also join existing products for focused improvements, modernization, or AI integration.',
  },
  {
    q: 'What kinds of products do you build?',
    a: 'We build web applications, internal tools, SaaS platforms, ERPs, AI-assisted workflows, and React Native mobile apps. The common thread is a specific problem that generic software does not solve cleanly.',
  },
  {
    q: 'How do you approach AI projects?',
    a: 'We use AI when it creates measurable leverage. That can include grounded retrieval, MCP tool access, document extraction, local model deployment, and human review for ambiguous or high-stakes decisions.',
  },
  {
    q: 'How does an engagement start?',
    a: 'We start with a free working session to understand the problem. If there is a fit, we define a focused first increment with a realistic scope, delivery plan, and cost before development begins.',
  },
  {
    q: 'Do we own the finished product?',
    a: 'Yes. You own your code, your data, and your infrastructure. We document the system so your team can understand it, operate it, and continue evolving it.',
  },
  {
    q: 'Can you support the product after launch?',
    a: 'Yes. We can stay involved for monitoring, support, product iteration, infrastructure management, and AI system optimization as usage grows.',
  },
];

export default function FAQ() {
  const [expanded, setExpanded] = useState<number | false>(0);

  return (
    <Box component="section" id="faq" sx={{ px: { xs: 2, md: '5vw' }, py: { xs: 9, md: 14 }, background: 'var(--to-soft)' }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.82fr 1.18fr' }, gap: { xs: 4, md: 9 } }}>
        <Box>
          <SectionLabel>FAQ</SectionLabel>
          <Typography variant="h2" sx={{ color: 'var(--to-ink)', fontSize: 'clamp(2.4rem, 5vw, 4.4rem)', lineHeight: 0.98, mb: 2.2 }}>
            Straight answers, before we start.
          </Typography>
          <Typography sx={{ color: 'var(--to-text)', fontSize: '1.06rem', lineHeight: 1.75, maxWidth: 470 }}>
            Still thinking through the shape of the problem? That is a perfectly good place to begin.
          </Typography>
        </Box>
        <Box>
          {faqs.map((faq, index) => (
            <Accordion
              key={faq.q}
              expanded={expanded === index}
              onChange={(_, open) => setExpanded(open ? index : false)}
              disableGutters
              elevation={0}
              sx={{
                borderTop: '1px solid var(--to-line-strong)',
                borderBottom: index === faqs.length - 1 ? '1px solid var(--to-line-strong)' : 'none',
                borderRadius: '0 !important',
                background: 'transparent',
                '&:before': { display: 'none' },
              }}
            >
              <AccordionSummary
                expandIcon={expanded === index ? <RemoveRoundedIcon sx={{ color: 'var(--to-accent)' }} /> : <AddRoundedIcon sx={{ color: 'var(--to-muted)' }} />}
                sx={{ px: 0, py: 1.2 }}
              >
                <Typography sx={{ color: 'var(--to-ink)', fontSize: { xs: '1.05rem', md: '1.16rem' }, fontWeight: 700 }}>{faq.q}</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 0, pt: 0, pb: 2.4 }}>
                <Typography sx={{ color: 'var(--to-text)', fontSize: '1rem', lineHeight: 1.8, maxWidth: 700 }}>{faq.a}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
