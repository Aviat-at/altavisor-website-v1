'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { useTheme } from '@mui/material/styles';
import SectionLabel, { AnimatedSection } from './SectionLabel';

const values = [
  {
    num: '01',
    grad: 'linear-gradient(135deg, #6366f1, #ec4899)',
    title: 'Complete Project Lifecycle',
    desc: "We handle every phase — discovery, UI/UX design, development, testing, deployment, and ongoing support. One team, one engagement, complete delivery.",
    details: [
      "When you work with Altavisor, you're not hiring a development shop that disappears after handing over a zip file. We own the full lifecycle: we start with a discovery session to understand your problem deeply, design the solution with your input, build it in two-week sprints with live demos, deploy it to production infrastructure we configure and manage, and remain available for support and iteration after launch.",
      "This matters because software problems don't stop at go-live. Requirements evolve, bugs surface in edge cases, user behaviour reveals new priorities. Having the same engineering team from discovery through post-launch means context is never lost — we know why every decision was made and can evolve the system with that understanding intact.",
      "We deliberately keep our client roster small so every project gets full attention. You work directly with the engineers writing your code — no account managers, no junior developers assigned after the kickoff call. The people in your discovery session are the people deploying your application.",
    ],
    highlights: ['Discovery through post-launch support', 'Direct engineer access', 'No handoffs or context loss', 'Small roster — real attention'],
  },
  {
    num: '02',
    grad: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    title: 'Built for Your Specific Problem',
    desc: "We build custom software around your actual workflow — not generic templates adapted to fit. Business applications, personal tools, SaaS platforms, or anything in between.",
    details: [
      "Off-the-shelf software is built for the average user, which means it fits no one perfectly. We build custom software engineered around the precise way your business or workflow operates — your terminology, your edge cases, your data model. If you have a specific problem that no existing tool solves cleanly, that's exactly the kind of project we take on.",
      "Our client base spans businesses and individuals. On the business side: internal tools, ERPs, SaaS platforms, client-facing portals, data dashboards, and process automation. On the personal side: productivity tools, hobby projects turned into real products, and software that solves niche but real problems. If the problem is specific, the software should be too.",
      "We've shipped production systems across a wide range of domains — print shop management, workforce scheduling, material compliance validation, e-commerce, and more. The domain knowledge we build during each engagement directly improves the quality of the solution we deliver.",
    ],
    highlights: ['Custom-built, not templated', 'Business & personal projects', 'Domain-specific expertise', 'Production since 2019'],
  },
  {
    num: '03',
    grad: 'linear-gradient(135deg, #f97316, #eab308)',
    title: 'AI as a First-Class Capability',
    desc: "AI is built into every layer of what we deliver — RAG pipelines, MCP servers, local model deployment, and intelligent workflow automation. Not bolted on at the end.",
    details: [
      "We implement AI at the engineering level, not the API-call level. That means RAG systems with proper chunking, hybrid retrieval, and re-ranking strategies; MCP servers that give AI models structured, permission-scoped access to your databases and tools; and local model deployment via Ollama or vLLM when data privacy requires it.",
      "AI is also how we raise the quality bar on everything else we deliver. Code review with AI-assisted static analysis plus human verification. Automated documentation generation. Intelligent test coverage analysis. The same AI capabilities we build for clients, we use in our own delivery process.",
      "We don't add AI because it's fashionable. We recommend it when it solves a real problem — and we tell you honestly when a simpler solution is the right answer. A well-designed query beats a RAG system for structured lookups. A reliable webhook beats an AI agent for deterministic workflows.",
    ],
    highlights: ['RAG · MCP · Local AI · Agents', 'AI in delivery, not just the product', "Honest recommendation — not AI for AI's sake"],
  },
  {
    num: '04',
    grad: 'linear-gradient(135deg, #7c3aed, #6366f1)',
    title: 'Quality, Security & Documentation',
    desc: "Every project we ship is secure, well-documented, and built to industry standards. Code review, security hardening, and complete technical documentation are not optional extras.",
    details: [
      "Quality is not a phase at the end of the project — it's a continuous property of how we work. Every pull request goes through automated static analysis and a human engineer review before merge. Security vulnerabilities, insecure patterns, and missing input validation are caught during development, not after launch.",
      "Security is built into the architecture from day one: least-privilege access controls, encrypted secrets management, network isolation, dependency auditing, and structured audit logging. For applications handling sensitive personal or business data, we design for compliance readiness (GDPR, SOC 2, HIPAA alignment) without being asked.",
      "Complete technical documentation ships with every project: API documentation, architecture diagrams, infrastructure runbooks, and onboarding guides. When you take ownership of the codebase, you understand it — and so does any future developer who joins your team.",
    ],
    highlights: ['Continuous security review', 'Human engineer on every PR', 'Compliance-ready architecture', 'Complete technical documentation'],
  },
  {
    num: '05',
    grad: 'linear-gradient(135deg, #10b981, #06b6d4)',
    title: 'Honest About Fit',
    desc: "We'll tell you upfront if we're not the right team for what you need. We'd rather refer you to someone better than take a project we can't do well.",
    details: [
      "Not every project is a good fit for us, and we'll say so in the discovery call. If what you need is a large engineering team at scale, a niche domain we haven't worked in, or a type of AI implementation outside our current experience — we'll tell you, and we'll often know who you should talk to.",
      "We've turned down projects because the timeline was unrealistic, the budget didn't match the scope, or another team was genuinely better suited. We'd rather have that honest 30-minute conversation than start something and disappoint you three months in.",
      "Honesty about fit is good for both sides. Clients who are right for us get our full technical attention. Clients who aren't right for us get pointed in the right direction. Everyone wins.",
    ],
    highlights: ['Free discovery call — no obligation', 'Honest scope + budget feedback', "Referrals when we're not the right fit"],
  },
];

type Value = typeof values[number];

export default function About() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Value | null>(null);
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const borderSubtle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  const borderHover = isLight ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.2)';
  const tagBg = isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.04)';
  const tagBorder = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';
  const watermark = isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.04)';

  const handleOpen = (v: Value) => {
    setSelected(v);
    setOpen(true);
  };

  return (
    <Box
      component="section"
      id="about"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: isLight ? '#f1f0ee' : '#0e0e0e' }}
    >
      <Grid container spacing={6} alignItems="center" sx={{ mb: 6 }}>
        <Grid item xs={12} md={6}>
          <Typography variant="h6" sx={{ color: '#3b82f6' }}>Who We Are</Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>
            We Don&apos;t Ship Templates.<br />We Build What Your Business Actually Needs.
          </Typography>
        </Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, fontWeight: 300 }}>
            Altavisor is a professional software development studio based in Waterloo, Ontario.
            We take on complete projects — web applications, mobile apps, AI systems, and custom business software —
            built specifically around your challenge. Every engagement runs the full lifecycle: discovery,
            design, development, deployment, and support. No templates, no handoffs, no shortcuts.
          </Typography>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        {values.map((v, i) => (
          <Grid item xs={12} sm={6} md={i < 3 ? 4 : 6} key={v.num}>
            <AnimatedSection delay={i * 80}>
              <Card
                onClick={() => handleOpen(v)}
                sx={{
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'transform 0.3s, border-color 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    borderColor: borderHover,
                    boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
                  },
                  '&::after': {
                    content: `"${v.num}"`,
                    position: 'absolute',
                    bottom: '1rem',
                    right: '1.5rem',
                    fontFamily: 'var(--font-syne), "Syne", sans-serif',
                    fontSize: '3.5rem',
                    fontWeight: 800,
                    color: watermark,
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
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 1.5 }}>
                    {v.desc}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '0.75rem',
                      color: '#00c2cb',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    Learn more →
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
            <Box sx={{ height: 4, background: selected.grad }} />

            <Box sx={{ p: { xs: 3, md: 4 } }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                <Box>
                  <Typography
                    sx={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      letterSpacing: '0.12em',
                      color: '#00c2cb',
                      mb: 0.75,
                      fontFamily: 'var(--font-syne), "Syne", sans-serif',
                    }}
                  >
                    {selected.num}
                  </Typography>
                  <Typography variant="h4" sx={{ fontSize: { xs: '1.4rem', md: '1.75rem' }, lineHeight: 1.2 }}>
                    {selected.title}
                  </Typography>
                </Box>
                <IconButton
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  sx={{ color: 'text.secondary', mt: -0.5, mr: -1, flexShrink: 0 }}
                >
                  <CloseIcon />
                </IconButton>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3.5 }}>
                {selected.details.map((para, i) => (
                  <Typography key={i} variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.85, fontSize: '0.9rem' }}>
                    {para}
                  </Typography>
                ))}
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 1,
                  pt: 2.5,
                  borderTop: `1px solid ${borderSubtle}`,
                }}
              >
                {selected.highlights.map((h) => (
                  <Box
                    key={h}
                    sx={{
                      px: 1.5,
                      py: 0.5,
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      fontWeight: 500,
                      border: `1px solid ${tagBorder}`,
                      background: tagBg,
                      color: 'text.secondary',
                    }}
                  >
                    {h}
                  </Box>
                ))}
              </Box>
            </Box>
          </DialogContent>
        )}
      </Dialog>
    </Box>
  );
}
