'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useTheme } from '@mui/material/styles';
import { CenteredSectionLabel } from './SectionLabel';

const faqs = [
  {
    q: 'Can you build my project from scratch, or do you only improve existing code?',
    a: "Both. Most of our engagements are greenfield — we design and build the full product from discovery through deployment. We also join existing projects as an embedded engineering team, take over a specific module, or handle a targeted scope like adding AI capabilities to an existing application. In every case, the same engineers are involved from start to finish.",
  },
  {
    q: 'Do you work with businesses, startups, and individuals?',
    a: "Yes — all three. On the business side we build internal tools, SaaS platforms, ERPs, client portals, and workflow automation. For startups we handle the full product lifecycle from MVP to production. For individuals, we build personal productivity tools, niche software that solves specific problems, and hobby projects that deserve to run properly. If the problem is specific and real, we're interested.",
  },
  {
    q: 'What does the full project lifecycle look like?',
    a: "Discovery and scoping (60–90 minutes, free) → system architecture and UI design → agile development in two-week sprints with live staging demos → CI/CD deployment to production → post-launch monitoring and support. You're an active participant throughout — not a passive recipient. You see working software every two weeks, not a big reveal at the end.",
  },
  {
    q: 'What types of applications do you build?',
    a: "Web applications (Django + React/Next.js), mobile apps (React Native for iOS and Android), SaaS platforms with multi-tenant architecture, internal business tools and ERPs, AI-powered applications with RAG pipelines and MCP integration, and custom workflow automation. We handle the full stack — database through UI.",
  },
  {
    q: 'What is RAG and MCP, and when would I need them?',
    a: "RAG (Retrieval-Augmented Generation) lets your AI give accurate answers grounded in your own documents and data — without hallucinations. You need it when you want an AI to answer questions about your knowledge base, product catalogue, or company documentation. MCP (Model Context Protocol) is the standard for giving AI models structured access to external tools — databases, APIs, file systems. You need it when you want an AI agent to take action in your existing systems, not just generate text.",
  },
  {
    q: 'Do you work on fixed-price or time-and-materials projects?',
    a: "Both. Fixed-price works well for clearly scoped projects — a defined MVP, a specific AI integration, a mobile app with agreed features. Time-and-materials suits evolving products where requirements develop as you learn what works. We scope honestly and flag any changes before they affect your budget. No surprises.",
  },
  {
    q: 'How do you handle security and data privacy?',
    a: "Security is a property of how we build, not an audit at the end. Every project gets SAST scanning and human engineer review on every pull request, encrypted secrets management, least-privilege access controls, and dependency auditing as standard. For data privacy requirements, we deploy AI models locally on your infrastructure — your data never reaches an external API. We also design for compliance readiness (GDPR, SOC 2, HIPAA) when your use case requires it.",
  },
  {
    q: "What's the minimum engagement size?",
    a: "We don't have minimum contracts. Most projects start with a free discovery call followed by a 2-week paid sprint to validate the approach and deliver something real. From there, we plan forward based on what you've learned. Reach out and we'll tell you honestly if we're the right fit — no pressure, no sales deck.",
  },
];

export default function FAQ() {
  const [expanded, setExpanded] = useState<number | false>(false);
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const borderSubtle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';

  return (
    <Box
      component="section"
      id="faq"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: isLight ? '#f9f8f6' : '#080808' }}
    >
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <CenteredSectionLabel>FAQ</CenteredSectionLabel>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 1.5 }}>
          Common Questions,<br />Straight Answers.
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 300, maxWidth: 480, mx: 'auto' }}>
          No fluff. If your question isn't here, email us at hello@altavisor.com.
        </Typography>
      </Box>

      <Box sx={{ maxWidth: 800, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 1 }}>
        {faqs.map((faq, i) => (
          <Accordion
            key={i}
            expanded={expanded === i}
            onChange={(_, isExpanded) => setExpanded(isExpanded ? i : false)}
            disableGutters
            elevation={0}
            sx={{
              border: '1px solid',
              borderColor: expanded === i ? 'rgba(0,194,203,0.3)' : borderSubtle,
              borderRadius: '12px !important',
              overflow: 'hidden',
              transition: 'border-color 0.3s',
              '&:before': { display: 'none' },
            }}
          >
            <AccordionSummary
              expandIcon={
                expanded === i
                  ? <RemoveIcon sx={{ color: '#00c2cb', fontSize: '1.1rem' }} />
                  : <AddIcon sx={{ color: 'text.secondary', fontSize: '1.1rem' }} />
              }
              sx={{
                px: 3,
                py: 1.5,
                '& .MuiAccordionSummary-content': { my: 1 },
              }}
            >
              <Typography sx={{ fontSize: { xs: '0.95rem', md: '1rem' }, fontWeight: 600 }}>
                {faq.q}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 3, pb: 2.5, pt: 0 }}>
              <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary', lineHeight: 1.8 }}>
                {faq.a}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Box>
  );
}
