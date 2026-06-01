'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { useTheme } from '@mui/material/styles';
import { CenteredSectionLabel, AnimatedSection } from './SectionLabel';

const steps = [
  {
    icon: '🔍', num: '01',
    title: 'Discovery & AI Scoping',
    desc: "We map your product, your data, and your automation goals. We define which problems need AI and which don't — and scope exactly what to build.",
    details: [
      "The discovery session is a 60–90 minute call where we ask a lot of questions — about your users, your data, your current pain points, and where AI can actually add value vs. where a simpler solution is better. We don't recommend AI for every problem. We recommend it when it's the right tool.",
      "After discovery, we produce a scope document that defines the tech stack, the AI architecture (RAG, MCP, agents, local vs. cloud models), and a realistic delivery timeline. For AI-assisted codebases, we also perform a security and quality gap analysis to identify what needs addressing before launch.",
      "If we surface any red flags during discovery — a timeline that's too tight, an AI approach that won't work for your data, or a security issue that needs fixing first — we raise them here. Honest scoping is how we avoid expensive surprises.",
    ],
    highlights: ['60–90 min discovery call', 'AI architecture recommendation', 'Written scope document', 'Security & quality gap analysis'],
  },
  {
    icon: '🧠', num: '02',
    title: 'AI Architecture & Design',
    desc: "We design the AI system — RAG pipeline, MCP server definitions, model selection, vector database schema, and human-in-the-loop workflows.",
    details: [
      "Before writing any code, we design the AI system. That means choosing the right retrieval strategy for your RAG pipeline (dense, sparse, or hybrid), designing the vector schema and chunking approach for your documents, and defining the MCP tool interfaces for your AI agents — with proper permission boundaries for each tool.",
      "Model selection happens here too: which tasks need a frontier model (Claude Opus, GPT-4o), which can run on a smaller model (Haiku, GPT-4o mini) for cost and latency, and which should run locally (Ollama + Llama 3) for privacy. Getting model selection right at the design stage avoids expensive re-architecting later.",
      "For automation workflows, we design the human-in-the-loop system: which AI outputs route to humans, what context they see, and how the review interface works. For new applications, we also produce UI wireframes and infrastructure topology diagrams — all reviewed and approved before development starts.",
    ],
    highlights: ['RAG pipeline architecture', 'MCP server interface design', 'Model selection & cost planning', 'Human-in-the-loop workflow design'],
  },
  {
    icon: '⚙️', num: '03',
    title: 'Build & Review',
    desc: "Two-week sprints with daily updates. AI pipelines, automation workflows, and application code — with human review on every critical path.",
    details: [
      "Development happens in two-week sprint cycles. Each sprint starts with a planning session where we agree on what will be built, and ends with a demo on the live staging environment. For AI features, demos include the full end-to-end flow: document ingestion, retrieval, model response, and any human verification steps.",
      "For AI-generated and AI-assisted codebases, our code review runs continuously throughout development — not just at the end. Every PR goes through automated SAST scanning and a human engineer review before merge. Security issues are caught sprint by sprint, not in a single audit before launch.",
      "You have full access to the shared project board throughout development. Every task is visible, every PR is linked, and every blocker is surfaced in real time. Daily async updates mean you always know what's happening — not at the next sprint demo.",
    ],
    highlights: ['2-week sprint cycles', 'Live staging demos', 'Continuous security review', 'Shared project board', 'Human review on every PR'],
  },
  {
    icon: '🚢', num: '04',
    title: 'Deploy & Secure',
    desc: "Automated pipelines push tested code to production. AI model endpoints, vector databases, and application servers — all hardened and monitored.",
    details: [
      "Every merge triggers an automated pipeline: tests run (including AI pipeline tests with mocked LLM responses), Docker images are built, SAST scans run, and the new version deploys to staging automatically. Production deployments are a single approved action — not a manual process involving SSH.",
      "We use Terraform to manage all infrastructure as code — including GPU instances, vector database clusters, and model serving infrastructure. Your entire AI stack is version-controlled, reviewable, and reproducible. If a server disappears, it comes back exactly as it was.",
      "Security hardening happens at deployment: API keys in encrypted secrets management, rate limiting on AI endpoints, prompt injection defenses, network isolation for model servers, and structured logging for every model call and tool invocation. The audit trail is live from day one.",
    ],
    highlights: ['GitHub Actions CI/CD', 'SAST on every deploy', 'Terraform AI infrastructure', 'Encrypted secrets management', 'Zero-downtime deployments'],
  },
  {
    icon: '📈', num: '05',
    title: 'Monitor & Optimize',
    desc: "AI cost monitoring, model performance tracking, retrieval quality metrics, and ongoing support as your product and usage grow.",
    details: [
      "After launch, we set up monitoring across the full AI stack: LLM API cost per request, token usage trends, retrieval latency, vector search accuracy, and model error rates — alongside standard uptime and infrastructure metrics. You know about problems before your users do, including unexpected AI spend spikes.",
      "AI systems need ongoing optimization as usage grows. We tune retrieval quality by evaluating RAG accuracy over real queries, adjust chunking strategies when new document types are added, optimize prompt templates as you learn what works, and right-size model selection as your traffic patterns become clear.",
      "We offer ongoing support retainers for clients who want continued access to the team post-launch. That means priority response for incidents, security patches, model updates as new versions are released, and quarterly AI cost reviews to make sure you're not paying for capacity or model tier you don't need.",
    ],
    highlights: ['AI cost & token monitoring', 'RAG quality evaluation', 'Model performance tracking', 'Retrieval optimization', 'Ongoing AI support retainer'],
  },
];

type Step = typeof steps[number];

export default function Process() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Step | null>(null);
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const borderSubtle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  const cellHover = isLight ? '#f7f6f4' : '#1e1e1e';
  const tagBg = isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.04)';
  const tagBorder = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';

  const handleOpen = (s: Step) => {
    setSelected(s);
    setOpen(true);
  };

  return (
    <Box
      component="section"
      id="process"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: isLight ? '#f1f0ee' : '#0e0e0e' }}
    >
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <CenteredSectionLabel>How We Work</CenteredSectionLabel>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 1.5 }}>
          From Prototype to Production
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', fontWeight: 300, maxWidth: 520, mx: 'auto' }}>
          A transparent, agile workflow where you are involved at every stage — from the first discovery call to post-launch monitoring and support.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(5,1fr)' },
          gap: '1px',
          background: borderSubtle,
          border: `1px solid ${borderSubtle}`,
          borderRadius: '16px',
          overflow: 'hidden',
        }}
      >
        {steps.map((s, i) => (
          <AnimatedSection key={s.num} delay={i * 80}>
            <Box
              onClick={() => handleOpen(s)}
              sx={{
                background: 'background.paper',
                bgcolor: 'background.paper',
                p: 3,
                height: '100%',
                cursor: 'pointer',
                transition: 'background 0.3s',
                '&:hover': { bgcolor: cellHover },
              }}
            >
              <Typography sx={{ fontSize: '1.6rem', mb: 1.5 }}>{s.icon}</Typography>
              <Typography sx={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.1em', color: '#00c2cb', mb: 1.5, fontFamily: 'var(--font-syne), "Syne", sans-serif' }}>
                {s.num}
              </Typography>
              <Typography variant="h6" sx={{ fontSize: '1rem', mb: 1, lineHeight: 1.3 }}>{s.title}</Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.65, fontSize: '0.8rem', mb: 1.5 }}>{s.desc}</Typography>
              <Typography sx={{ fontSize: '0.72rem', color: '#00c2cb', fontWeight: 600, letterSpacing: '0.04em' }}>
                Learn more →
              </Typography>
            </Box>
          </AnimatedSection>
        ))}
      </Box>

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
            <Box sx={{ height: 4, background: 'linear-gradient(90deg, #00c2cb, #3b82f6)' }} />

            <Box sx={{ p: { xs: 3, md: 4 } }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 52, height: 52, borderRadius: '14px', flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.6rem',
                      background: 'rgba(0,194,203,0.08)',
                      border: '1px solid rgba(0,194,203,0.15)',
                    }}
                  >
                    {selected.icon}
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.12em',
                        color: '#00c2cb', mb: 0.4,
                        fontFamily: 'var(--font-syne), "Syne", sans-serif',
                      }}
                    >
                      Step {selected.num}
                    </Typography>
                    <Typography variant="h4" sx={{ fontSize: { xs: '1.3rem', md: '1.6rem' }, lineHeight: 1.2 }}>
                      {selected.title}
                    </Typography>
                  </Box>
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
                  display: 'flex', flexWrap: 'wrap', gap: 1,
                  pt: 2.5, borderTop: `1px solid ${borderSubtle}`,
                }}
              >
                {selected.highlights.map((h) => (
                  <Box
                    key={h}
                    sx={{
                      px: 1.5, py: 0.5, borderRadius: '20px',
                      fontSize: '0.75rem', fontWeight: 500,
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
