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

const services = [
  {
    icon: '💻', tag: 'Development', tagColor: '#a78bfa',
    grad: 'linear-gradient(135deg, #6366f1, #ec4899)',
    title: 'Custom Software Development',
    desc: "When no existing tool fits your workflow, the right answer is software built specifically for it. We design and build web apps, SaaS platforms, and internal tools from scratch — engineered to your exact requirements, owned entirely by you.",
    checks: ['Web apps, mobile apps, and SaaS platforms', 'Business process software & internal tools', 'Complete delivery from design to production'],
    iconBg: 'rgba(139,92,246,0.15)',
    details: [
      "We build software that fits the exact shape of your problem — not a template stretched to accommodate you. Every project starts with a discovery session where we understand your workflow, your users, your data model, and your constraints. The solution we design emerges from that understanding, not from a product catalogue.",
      "Our full-stack capability covers the complete surface area: Django REST APIs, React and Next.js frontends, PostgreSQL databases, mobile apps via React Native, real-time features, Stripe billing, multi-tenant SaaS architecture, role-based access control, and anything else your application requires. We own the full delivery from database schema to pixel-level UI.",
      "We've built production systems across a range of domains — print shop ERPs, workforce management SaaS, material compliance validation platforms, and e-commerce applications. The domain knowledge we accumulate in your industry directly improves the quality of what we build for you.",
    ],
    highlights: ['Django · React · Next.js · PostgreSQL', 'React Native mobile apps', 'SaaS · ERP · Internal tools', 'Stripe billing & payments', 'Full-stack ownership'],
  },
  {
    icon: '🤖', tag: 'AI', tagColor: '#00c2cb',
    grad: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    title: 'AI Integration & Implementation',
    desc: "When you want AI that does real work — not just a chatbot — we implement it properly. RAG pipelines grounded in your actual data. MCP servers giving AI access to your tools. Local models when your data cannot leave your servers.",
    checks: ['RAG systems with hybrid retrieval & re-ranking', 'MCP server development for AI tool access', 'Local AI deployment (Ollama, vLLM) for data privacy'],
    iconBg: 'rgba(0,194,203,0.15)',
    details: [
      "We implement AI at depth, not at the surface. RAG pipelines built with proper chunking strategies, vector storage (pgvector or Pinecone), hybrid search, and retrieval evaluation. MCP servers that give AI models structured, permission-scoped access to your databases, APIs, and internal tools. Local model deployment on your infrastructure when data privacy is a hard requirement.",
      "For cloud AI integration — Claude, OpenAI, Gemini — we handle the engineering that makes it production-safe: prompt caching to reduce costs, streaming responses for real-time UX, function calling and tool use, rate limiting per user, and structured observability so you always know what your AI is doing and what it costs.",
      "We also build intelligent workflow automation with a human-in-the-loop verification layer. AI handles the high-volume, high-confidence work automatically. Anything ambiguous or high-stakes routes to a human reviewer with full context. The audit trail records every decision — what the AI decided, its confidence, and any human review. The result is automation that runs at scale without sacrificing accuracy.",
    ],
    highlights: ['RAG · MCP · Local AI (Ollama)', 'Claude · OpenAI · Gemini APIs', 'Human-in-the-loop automation', 'pgvector · Pinecone vector search', 'AI cost & usage monitoring'],
  },
  {
    icon: '🎨', tag: 'Design', tagColor: '#ec4899',
    grad: 'linear-gradient(135deg, #ec4899, #6366f1)',
    title: 'UI/UX Design',
    desc: "When your software looks like it was built by engineers instead of designed for humans, users stop trusting it. We design interfaces grounded in how your users actually think — from research and wireframes through pixel-perfect implementation.",
    checks: ['User research & information architecture', 'Figma component systems & design tokens', 'Accessible, responsive across all devices'],
    iconBg: 'rgba(236,72,153,0.15)',
    details: [
      "Good design starts with understanding — not with opening Figma. We begin every design engagement with a structured discovery of your users: their goals, their mental model, and where existing flows break down. That understanding shapes every layout and interaction decision that follows.",
      "We design in Figma with a component-first approach, building a reusable design system rather than one-off screens. Every component is defined with variants, states, and responsive behaviour documented. When your product grows, new features inherit the visual language without starting from scratch.",
      "Every design ships with accessibility baked in — WCAG 2.1 AA minimum, keyboard navigation, appropriate contrast ratios, and semantic structure for screen readers. We stay in the loop through development to ensure what gets built matches what was designed — we don't hand off a file and disappear.",
    ],
    highlights: ['Figma component systems', 'WCAG 2.1 AA accessibility', 'User research & wireframing', 'Mobile-first responsive design', 'Dev handoff with full specs'],
  },
  {
    icon: '☁️', tag: 'Infrastructure', tagColor: '#f97316',
    grad: 'linear-gradient(135deg, #f97316, #eab308)',
    title: 'Cloud, DevOps & Hosting',
    desc: "When your application needs to run reliably at 3am with no one watching, infrastructure matters. We set up and fully manage CI/CD pipelines, containerised deployments, and Terraform-managed cloud or bare metal — so your software runs without you thinking about it.",
    checks: ['GitHub Actions CI/CD on every push', 'Docker + Kubernetes or bare metal', 'Terraform infrastructure as code'],
    iconBg: 'rgba(249,115,22,0.15)',
    details: [
      "Every project we deliver ships with a complete CI/CD pipeline: automated tests run on every pull request, Docker images are built and pushed, and the new version deploys to staging automatically on merge. Production deployments are a single approved action — not a manual process involving SSH and crossed fingers.",
      "We use Terraform to define all infrastructure as code. Your entire cloud environment — servers, databases, load balancers, DNS, IAM roles — is version-controlled, reviewable, and reproducible. A new environment spins up in minutes. Nothing is configured by hand that can drift or be forgotten.",
      "We deploy to wherever makes sense for your workload and budget. AWS, GCP, Azure, bare metal (Hetzner, OVH), or hybrid. For AI workloads that need GPU compute, we provision and configure dedicated GPU servers with full NVIDIA driver setup. Bare metal is often 60–70% cheaper than cloud for sustained AI inference workloads — we show you the honest comparison.",
    ],
    highlights: ['GitHub Actions CI/CD', 'Docker + Kubernetes', 'Terraform IaC', 'AWS · GCP · Bare Metal · GPU servers', 'Zero-downtime deployments'],
  },
  {
    icon: '🔒', tag: 'Security', tagColor: '#10b981',
    grad: 'linear-gradient(135deg, #10b981, #06b6d4)',
    title: 'Security, Code Review & Documentation',
    desc: "When security is an afterthought, it becomes an incident. We build it in from day one — automated scanning and human review on every pull request, encrypted secrets, least-privilege access — and deliver complete documentation so your team always understands what they own.",
    checks: ['SAST scanning & dependency auditing on every PR', 'Human engineer review on every critical path', 'Complete API docs, architecture diagrams & runbooks'],
    iconBg: 'rgba(16,185,129,0.15)',
    details: [
      "Security is built into the architecture from the first line of code — not retrofitted before launch. We apply the principle of least privilege at every layer: API keys scoped to exactly what they need, database roles with row-level security, network isolation between services, and encrypted secrets management. Common vulnerabilities — SQL injection, XSS, broken authentication, insecure direct object references — are caught in code review before they become incidents.",
      "Our review process combines automated SAST scanning and dependency auditing on every pull request with a human engineer reading every critical path before merge. Automated tools catch what's known. Human review catches what's contextual — insecure business logic, missing authorization checks, data leakage through logging. Both layers are required.",
      "Complete technical documentation ships with every project: API reference, database schema docs, architecture diagrams, infrastructure runbooks, and developer onboarding guides. When you take ownership of your codebase, you understand it fully — and so does any future developer on your team. Documentation is not an afterthought; it's a deliverable.",
    ],
    highlights: ['OWASP Top 10 coverage', 'Human engineer code review', 'Encrypted secrets management', 'API docs · Architecture diagrams · Runbooks', 'SOC 2 · GDPR · HIPAA alignment'],
  },
  {
    icon: '📱', tag: 'Mobile', tagColor: '#7c3aed',
    grad: 'linear-gradient(135deg, #7c3aed, #6366f1)',
    title: 'Mobile App Development',
    desc: "When your business problem needs to be in your users' pockets — not just their browser — we build it. iOS and Android from a single React Native codebase, with native device features, offline sync, and push notifications, fully integrated with your backend.",
    checks: ['iOS & Android from a single codebase', 'Native device features (camera, notifications, biometrics)', 'Deep integration with your web app backend'],
    iconBg: 'rgba(124,58,237,0.15)',
    details: [
      "We build cross-platform mobile apps using React Native — one codebase that compiles to native iOS and Android. For most business and personal applications, this is the right approach: shared logic, consistent UX, faster development, and a single team that owns both platforms. Where native-only performance is required, we scope accordingly.",
      "Mobile apps we build integrate deeply with your existing backend and AI services. Push notifications via FCM and APNs, camera and media access, biometric authentication, offline-first data sync, and real-time features via WebSockets. If your web application already exists, the mobile app extends it — it doesn't duplicate it.",
      "We handle the full mobile delivery: App Store and Google Play submission, certificate management, build pipelines via Expo EAS or Fastlane, and staged rollouts. Post-launch, we manage updates, compatibility testing across OS versions, and performance monitoring so your app stays reliable as the platform evolves.",
    ],
    highlights: ['React Native (iOS & Android)', 'Expo EAS build pipelines', 'Push notifications · Biometrics · Camera', 'App Store & Google Play submission', 'Offline sync & real-time features'],
  },
];

type Service = typeof services[number];

export default function Services() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Service | null>(null);
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const borderSubtle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  const borderHover = isLight ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.18)';
  const tagBg = isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.04)';
  const tagBorder = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';

  const handleOpen = (s: Service) => {
    setSelected(s);
    setOpen(true);
  };

  return (
    <Box
      component="section"
      id="services"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: isLight ? '#f9f8f6' : '#080808' }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6, flexWrap: 'wrap', gap: 3 }}>
        <Box>
          <SectionLabel>What We Deliver</SectionLabel>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>
            What We Build,<br />And What It Solves.
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, maxWidth: 360, fontWeight: 300 }}>
          Every service exists to solve a specific type of problem. Click any card to see exactly how we approach it.
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {services.map((s, i) => (
          <Grid item xs={12} md={6} key={s.title}>
            <AnimatedSection delay={i * 60}>
              <Card
                onClick={() => handleOpen(s)}
                sx={{
                  height: '100%',
                  overflow: 'hidden',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'transform 0.3s, border-color 0.3s, box-shadow 0.3s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: borderHover,
                    boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
                  },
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
                      sx={{
                        display: 'inline-block', mt: 1.5, fontSize: '0.8rem',
                        color: '#00c2cb', fontWeight: 600,
                        letterSpacing: '0.04em',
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
                      border: `1px solid ${borderSubtle}`,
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
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 48, height: 48, borderRadius: '12px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.4rem', background: selected.iconBg,
                      border: `1px solid ${borderSubtle}`, flexShrink: 0,
                    }}
                  >
                    {selected.icon}
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '0.68rem', textTransform: 'uppercase',
                        letterSpacing: '0.12em', fontWeight: 600,
                        color: selected.tagColor, mb: 0.4,
                      }}
                    >
                      {selected.tag}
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
                      px: 1.5, py: 0.5,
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
