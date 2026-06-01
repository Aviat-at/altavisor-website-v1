'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { useTheme } from '@mui/material/styles';
import { CenteredSectionLabel } from './SectionLabel';

const techs = [
  {
    name: 'Claude API', category: 'AI', categoryColor: '#00c2cb', icon: '🧬',
    summary: 'Anthropic\'s frontier model for intelligent applications.',
    detail: "Claude is our primary LLM for building AI-powered applications. We use the Anthropic API for text generation, document analysis, code review, classification, and multi-turn agentic workflows. Claude's extended context window makes it ideal for RAG pipelines that need to reason over long retrieved documents. We implement prompt caching to reduce latency and cost on repeated system prompt patterns, tool use for function calling into external APIs, and streaming responses for real-time user-facing features.",
    tags: ['Tool use · Function calling', 'Prompt caching', 'Extended context', 'Streaming', 'Agentic workflows'],
  },
  {
    name: 'Ollama', category: 'AI', categoryColor: '#00c2cb', icon: '🦙',
    summary: 'Local LLM deployment for private, on-premise AI.',
    detail: "Ollama lets us run open-source language models — Llama 3, Mistral, Qwen, Gemma, Phi — on your own servers without any data leaving your infrastructure. We use it for clients with data privacy requirements, low-latency needs, or workloads where cloud API costs are prohibitive at scale. We deploy Ollama in Docker containers, configure GPU passthrough for NVIDIA hardware, and expose a compatible OpenAI API interface so existing application code can switch between local and cloud models with a config change.",
    tags: ['Llama 3 · Mistral · Qwen', 'GPU-accelerated inference', 'On-premise deployment', 'OpenAI-compatible API', 'Zero data egress'],
  },
  {
    name: 'MCP', category: 'AI', categoryColor: '#00c2cb', icon: '🔌',
    summary: 'Model Context Protocol — connecting AI to your tools.',
    detail: "Model Context Protocol (MCP) is the open standard for giving AI models structured, secure access to external tools, databases, and APIs. We build MCP servers that expose your internal systems — databases, file stores, internal APIs, CRMs — as tools that Claude and other MCP-compatible clients can call directly. Each tool has defined inputs, outputs, and permissions so the AI can only access what it should. MCP replaces brittle prompt engineering with a proper protocol for AI-to-tool communication.",
    tags: ['MCP server development', 'Tool definitions', 'Permission scoping', 'Claude Desktop integration', 'Database & API access'],
  },
  {
    name: 'LangChain', category: 'AI', categoryColor: '#00c2cb', icon: '⛓️',
    summary: 'Orchestration framework for AI pipelines.',
    detail: "LangChain provides the orchestration layer for complex AI pipelines: multi-step chains, document loaders, text splitters, vector store integrations, and agent toolkits. We use it selectively — for workflows where its abstractions genuinely reduce complexity, not as a default for every AI feature. For RAG pipelines, LangChain's document loaders handle PDF, DOCX, HTML, and plain text ingestion with consistent chunking and metadata extraction. For agents, its tool definition pattern integrates cleanly with function-calling models.",
    tags: ['RAG pipeline orchestration', 'Document loaders', 'Agent toolkits', 'Vector store integrations', 'Chain composition'],
  },
  {
    name: 'pgvector', category: 'Database', categoryColor: '#06b6d4', icon: '🧮',
    summary: 'Vector search inside PostgreSQL — no extra infrastructure.',
    detail: "pgvector is a PostgreSQL extension that adds vector similarity search to your existing database. For most RAG applications, it's the right starting point: you get approximate nearest-neighbor search using IVFFlat or HNSW indexes, cosine/L2/inner product distance metrics, and the ability to combine vector search with structured SQL filters in a single query. Running vector search in PostgreSQL means one less service to manage, one less billing line, and all the ACID guarantees and backup tooling you already have for your database.",
    tags: ['Vector similarity search', 'HNSW · IVFFlat indexes', 'Hybrid SQL + vector queries', 'PostgreSQL-native', 'No extra service'],
  },
  {
    name: 'Pinecone', category: 'Database', categoryColor: '#06b6d4', icon: '🌲',
    summary: 'Managed vector database for large-scale retrieval.',
    detail: "Pinecone is the managed vector database we use when pgvector hits its limits — typically at tens of millions of vectors or when retrieval latency needs to stay under 10ms regardless of index size. It handles index management, replication, and scaling automatically. We use Pinecone's namespace feature for multi-tenant RAG systems where each tenant's vectors are isolated. For metadata filtering, Pinecone's filter syntax lets us combine vector search with structured metadata (date ranges, document types, user IDs) in a single query.",
    tags: ['Managed vector DB', 'Namespaces for multi-tenancy', 'Metadata filtering', 'Sub-10ms retrieval', 'Billion-scale indexes'],
  },
  {
    name: 'OpenAI API', category: 'AI', categoryColor: '#00c2cb', icon: '🤖',
    summary: 'GPT-4o and embeddings for AI features.',
    detail: "We integrate OpenAI's API for clients already on the OpenAI ecosystem or where GPT-4o's specific capabilities are a better fit for the task. We use the Embeddings API (text-embedding-3-large) extensively for generating vector representations of documents and queries in RAG systems — it produces high-quality dense embeddings that work well with both pgvector and Pinecone. We handle OpenAI function calling, structured outputs, vision capabilities, and the Assistants API depending on the workflow requirements.",
    tags: ['GPT-4o integration', 'text-embedding-3 embeddings', 'Function calling', 'Structured outputs', 'Vision capabilities'],
  },
  {
    name: 'Django', category: 'Backend', categoryColor: '#10b981', icon: '🐍',
    summary: 'Our primary backend framework.',
    detail: "Django is a batteries-included Python web framework we use for every backend we build. It gives us a mature ORM, a built-in admin panel, a robust authentication system, and a clean URL routing layer — all out of the box. We build REST APIs on top of Django using Django REST Framework, with serializers, viewsets, and token-based authentication. Django's ORM makes complex database queries safe and readable, and its migration system keeps schema changes version-controlled and reversible. For AI applications, Django's background task support via Celery handles async LLM calls and document ingestion pipelines.",
    tags: ['Python', 'REST API', 'ORM', 'Admin panel', 'Celery integration'],
  },
  {
    name: 'React', category: 'Frontend', categoryColor: '#3b82f6', icon: '⚛️',
    summary: 'Our UI library for dynamic frontends.',
    detail: "React is our go-to for complex, interactive web interfaces. We use it for dashboards, multi-step forms, real-time data views, and AI chat interfaces that need dynamic state without full page reloads. We write modern React with hooks — useState, useEffect, useContext, and custom hooks for shared logic. For AI streaming responses, we use React's state management to handle partial token streams and render incrementally. For server-side rendering and routing we pair React with Next.js.",
    tags: ['Hooks', 'React Query', 'Streaming UI', 'Real-time AI chat', 'Component architecture'],
  },
  {
    name: 'Next.js', category: 'Frontend', categoryColor: '#3b82f6', icon: '▲',
    summary: 'React with routing, SSR, and performance baked in.',
    detail: "Next.js is what we use when a React project needs server-side rendering, static generation, or built-in routing. For AI applications, Next.js API routes are where we proxy LLM calls — keeping API keys server-side, adding rate limiting per user, and streaming responses directly to the client using the Vercel AI SDK pattern. The App Router with server components reduces the JavaScript bundle for content-heavy pages while keeping AI-interactive components client-rendered where needed.",
    tags: ['App Router', 'Server components', 'AI streaming routes', 'SSR / SSG', 'API routes'],
  },
  {
    name: 'PostgreSQL', category: 'Database', categoryColor: '#06b6d4', icon: '🐘',
    summary: 'Our default relational database, now with vector search.',
    detail: "PostgreSQL is the database we reach for first on every project. With the pgvector extension, it also handles vector similarity search for RAG systems — eliminating the need for a separate vector database in most applications. We use row-level security for multi-tenant data isolation, JSONB columns for flexible AI-generated structured data, and full-text search for hybrid retrieval pipelines that combine keyword and semantic search. We run it in Docker locally and on managed services in production.",
    tags: ['ACID compliance', 'pgvector extension', 'Row-level security', 'JSONB columns', 'Hybrid search'],
  },
  {
    name: 'Docker', category: 'Infrastructure', categoryColor: '#f97316', icon: '🐳',
    summary: 'Consistent, reproducible environments everywhere.',
    detail: "Docker is how we ensure that what runs on a developer's laptop is identical to what runs in production — including AI model servers. Every service — Django, Celery, Nginx, PostgreSQL, Redis, Ollama — runs in its own container defined by a Dockerfile. For GPU workloads, we use NVIDIA Container Toolkit to pass GPU access into AI inference containers. Docker Compose ties everything together locally so any developer can run the full AI stack with a single command.",
    tags: ['Containerization', 'GPU passthrough (NVIDIA)', 'Ollama containers', 'Docker Compose', 'CI/CD integration'],
  },
  {
    name: 'Kubernetes', category: 'Infrastructure', categoryColor: '#f97316', icon: '☸️',
    summary: 'Container orchestration for production scale.',
    detail: "Kubernetes is what we use when a project outgrows a single server. For AI workloads, it handles GPU node scheduling, horizontal pod autoscaling for inference services, and rolling deployments of model updates without downtime. We use node selectors and taints to route GPU workloads to GPU-enabled nodes and CPU workloads to cheaper compute. We deploy to managed Kubernetes clusters (EKS, GKE) using Helm charts for reusable, templated deployment configs.",
    tags: ['GPU node scheduling', 'Pod autoscaling', 'Helm charts', 'EKS / GKE', 'Rolling model updates'],
  },
  {
    name: 'Terraform', category: 'Infrastructure', categoryColor: '#f97316', icon: '🏗️',
    summary: 'Infrastructure defined in code, not clicks.',
    detail: "Terraform lets us define cloud infrastructure — servers, load balancers, databases, DNS records, IAM roles, GPU instances — as code that lives in version control. Every change to your infrastructure is reviewed in a pull request, every environment is reproducible, and setting up a GPU cluster for AI inference is a single command. We use it for AWS, GCP, and bare metal providers. Infrastructure for AI workloads is especially important to manage as code given the cost of accidentally leaving GPU instances running.",
    tags: ['Infrastructure as code', 'GPU instance management', 'AWS / GCP / Azure', 'Version-controlled infra', 'Reproducible environments'],
  },
  {
    name: 'AWS', category: 'Cloud', categoryColor: '#ec4899', icon: '☁️',
    summary: 'Our most-used cloud provider.',
    detail: "AWS is where most of our cloud deployments live. For AI workloads, we use EC2 P-series and G-series instances for GPU inference, SageMaker for managed model endpoints when appropriate, S3 for document storage in RAG pipelines, and Bedrock for Claude API access via AWS IAM instead of Anthropic API keys. We manage all AWS infrastructure through Terraform. For clients where cloud AI API costs are growing quickly, we do a cost analysis and often find that moving to on-premise or bare metal inference is significantly cheaper.",
    tags: ['EC2 GPU instances', 'S3 for RAG documents', 'Bedrock integration', 'EKS', 'Cost optimization'],
  },
  {
    name: 'Celery', category: 'Backend', categoryColor: '#10b981', icon: '🌿',
    summary: 'Async task queue for AI pipelines and background work.',
    detail: "Celery handles everything that shouldn't block a web request — including LLM calls, document ingestion, embedding generation, and AI workflow execution. For RAG systems, Celery workers process document uploads asynchronously: chunking, embedding, and upserting to the vector database without holding up the API response. For AI automation workflows, Celery Beat schedules recurring agent runs on defined intervals. We use Redis as the message broker and result backend.",
    tags: ['Async LLM calls', 'Document ingestion pipelines', 'Embedding generation', 'Celery Beat scheduling', 'Redis broker'],
  },
  {
    name: 'Redis', category: 'Backend', categoryColor: '#10b981', icon: '🔴',
    summary: 'Fast in-memory store for caching and queues.',
    detail: "Redis is an in-memory data store we use for caching, message brokering, and AI session management. For AI applications, we cache embedding results so repeated documents don't require re-embedding, and we cache LLM responses for identical prompts to reduce API costs. As the Celery message broker, it queues document ingestion and AI workflow tasks. For conversational AI features, we store chat history and context windows in Redis with appropriate TTLs.",
    tags: ['Embedding result cache', 'LLM response caching', 'Celery broker', 'Chat history storage', 'Session management'],
  },
  {
    name: 'GitHub Actions', category: 'DevOps', categoryColor: '#a78bfa', icon: '⚡',
    summary: 'CI/CD pipelines that run on every push.',
    detail: "GitHub Actions is our CI/CD platform of choice. Every pull request triggers a workflow: lint checks, unit tests, integration tests (including AI pipeline tests with mocked LLM responses), and a Docker build. For AI-generated codebases, we add SAST scanning and dependency auditing to the CI pipeline. Merging to main automatically deploys to staging. Production deployments are a manual trigger — one click after reviewing the staging deployment.",
    tags: ['CI on every PR', 'SAST scanning', 'Automated staging deploy', 'Docker build + push', 'Dependency auditing'],
  },
  {
    name: 'Bare Metal', category: 'Infrastructure', categoryColor: '#f97316', icon: '🖥️',
    summary: 'Dedicated GPU servers for AI inference at scale.',
    detail: "Bare metal is often the right call for sustained AI inference workloads. Cloud GPU instances (A10G, A100, H100) are expensive at steady utilization — dedicated GPU servers on Hetzner, OVH, or Lambda Labs can be 60–70% cheaper for the same compute. We provision and configure GPU bare metal with full NVIDIA driver setup, Docker GPU passthrough, Ollama or vLLM for model serving, and Prometheus/Grafana for GPU utilization monitoring. Everything is configured via Terraform and Ansible so it's reproducible and version-controlled.",
    tags: ['GPU inference servers', 'Ollama · vLLM deployment', 'Hetzner / OVH / Lambda Labs', 'NVIDIA GPU setup', 'Cost-effective AI compute'],
  },
];

const doubled = [...techs, ...techs];
type Tech = typeof techs[number];

export default function TechStack() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Tech | null>(null);
  const [paused, setPaused] = useState(false);
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const sectionBg = isLight ? '#f1f0ee' : '#0e0e0e';
  const borderSubtle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  const tagBg = isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.04)';
  const tagBorder = isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';

  const handleOpen = (name: string) => {
    const tech = techs.find((t) => t.name === name);
    if (!tech) return;
    setSelected(tech);
    setOpen(true);
    setPaused(true);
  };

  return (
    <Box
      component="section"
      id="techstack"
      sx={{ py: { xs: 6, md: 8 }, background: sectionBg, overflow: 'hidden' }}
    >
      <CenteredSectionLabel>Our Stack</CenteredSectionLabel>
      <Typography
        variant="h2"
        sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' }, textAlign: 'center', mb: 1.5 }}
      >
        AI-Native. Production-Tested.
      </Typography>
      <Typography
        sx={{ textAlign: 'center', color: 'text.secondary', fontSize: '0.85rem', mb: 5 }}
      >
        Click any technology to learn how we use it.
      </Typography>

      {/* Marquee track — fade colors MUST match sectionBg exactly */}
      <Box
        sx={{
          position: 'relative',
          '&::before, &::after': {
            content: '""',
            position: 'absolute',
            top: 0, bottom: 0,
            width: { xs: 40, md: 100 },
            zIndex: 2,
            pointerEvents: 'none',
          },
          '&::before': { left: 0, background: `linear-gradient(to right, ${sectionBg}, transparent)` },
          '&::after': { right: 0, background: `linear-gradient(to left, ${sectionBg}, transparent)` },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            gap: 1.5,
            width: 'max-content',
            animation: 'marquee 30s linear infinite',
            animationPlayState: paused ? 'paused' : 'running',
            '@keyframes marquee': {
              from: { transform: 'translateX(0)' },
              to: { transform: 'translateX(-50%)' },
            },
            '&:hover': { animationPlayState: 'paused' },
          }}
        >
          {doubled.map((tech, i) => (
            <Box
              key={`${tech.name}-${i}`}
              onClick={() => handleOpen(tech.name)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 2,
                py: 1,
                borderRadius: '8px',
                border: `1px solid ${borderSubtle}`,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                transition: 'border-color 0.2s, background 0.2s, transform 0.2s',
                '&:hover': {
                  borderColor: 'rgba(0,194,203,0.4)',
                  background: 'rgba(0,194,203,0.07)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <Typography sx={{ fontSize: '1rem', lineHeight: 1 }}>{tech.icon}</Typography>
              <Typography
                sx={{
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  color: 'text.secondary',
                  letterSpacing: '0.02em',
                }}
              >
                {tech.name}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Detail Dialog */}
      <Dialog
        open={open}
        onClose={() => { setOpen(false); setPaused(false); }}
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
                        fontSize: '0.68rem', textTransform: 'uppercase',
                        letterSpacing: '0.12em', fontWeight: 600,
                        color: selected.categoryColor, mb: 0.4,
                      }}
                    >
                      {selected.category}
                    </Typography>
                    <Typography variant="h4" sx={{ fontSize: { xs: '1.4rem', md: '1.7rem' }, lineHeight: 1.15 }}>
                      {selected.name}
                    </Typography>
                    <Typography sx={{ fontSize: '0.82rem', color: 'text.secondary', mt: 0.4 }}>
                      {selected.summary}
                    </Typography>
                  </Box>
                </Box>
                <IconButton
                  onClick={() => { setOpen(false); setPaused(false); }}
                  aria-label="Close"
                  sx={{ color: 'text.secondary', mt: -0.5, mr: -1, flexShrink: 0 }}
                >
                  <CloseIcon />
                </IconButton>
              </Box>

              <Typography
                variant="body2"
                sx={{ color: 'text.secondary', lineHeight: 1.9, fontSize: '0.9rem', mb: 3.5 }}
              >
                {selected.detail}
              </Typography>

              <Box
                sx={{
                  display: 'flex', flexWrap: 'wrap', gap: 1,
                  pt: 2.5, borderTop: `1px solid ${borderSubtle}`,
                }}
              >
                {selected.tags.map((tag) => (
                  <Box
                    key={tag}
                    sx={{
                      px: 1.5, py: 0.5, borderRadius: '20px',
                      fontSize: '0.75rem', fontWeight: 500,
                      border: `1px solid ${tagBorder}`,
                      background: tagBg,
                      color: 'text.secondary',
                    }}
                  >
                    {tag}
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
