'use client';
import { useState } from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import CheckRounded from '@mui/icons-material/CheckRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import SiteShell from './SiteShell';
import ERPVisual from './ERPVisual';
import MorganChat from './MorganChat';
import IllustrationCard from './IllustrationCard';
import InteractiveWorkflowStepper from './InteractiveWorkflowStepper';

const modules = [
  ['Customers & CRM', 'Build a reliable record of people, organizations, customer relationships, commercial terms, pricing and activity history.', 'Available'],
  ['Sales & quotations', 'Move from quotation to sales order, invoice, return and payment without rebuilding the same customer and line-item data.', 'Available'],
  ['Jobs & production', 'Plan customer work, record production output and independent costs, then compare estimated and actual profitability.', 'Available'],
  ['Purchasing', 'Control requisitions, purchase orders, receipts, supplier bills, three-way matching and purchase returns.', 'Available'],
  ['Finance & accounting', 'Manage the chart of accounts, journals, receivables, payables, banking, tax and financial statements.', 'Available'],
  ['Inventory & warehouse', 'The planned stock ledger will connect material receipts, warehouse movements, deliveries and returns.', 'Planned'],
];

const industries = [
  [
    'Printing & signage',
    'Price flex printing by used area and off-cut, route production work, capture material and ink usage, and review actual job margin.',
    '/industries/printing',
    '/illustrations/product_jobs.png',
  ],
  [
    'Construction',
    'Keep estimates, purchasing, labour, materials, jobs and profitability connected.',
    '/industries/construction',
    '/illustrations/plumbing.png',
  ],
  [
    'Manufacturing',
    'Connect products, raw materials, suppliers, production records and cost control.',
    '/industries/manufacturing',
    '/illustrations/hero_erp.png',
  ],
  [
    'HVAC',
    'Bring customer history, service work, parts, quotes and invoices into one workflow.',
    '/industries/hvac',
    '/illustrations/hvac.png',
  ],
  [
    'Field service',
    'Give office and field teams one reliable view of jobs, updates and billing.',
    '/industries/field-service',
    '/illustrations/field_service.png',
  ],
  [
    'Plumbing & electrical',
    'Coordinate service calls, materials, job progress and customer communication.',
    '/industries/field-service',
    '/illustrations/plumbing.png',
  ],
];

const section = { px: { xs: 2, md: 4 }, py: { xs: 9, md: 14 } };
const inner = { maxWidth: 1380, mx: 'auto' };

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <Typography
      sx={{
        color: '#e85d3f',
        fontSize: '.76rem',
        fontWeight: 800,
        letterSpacing: '.14em',
        textTransform: 'uppercase',
        mb: 2,
      }}
    >
      {children}
    </Typography>
  );
}

export default function ERPHome() {
  const [chat, setChat] = useState(false);

  return (
    <SiteShell>
      {/* Hero Section with Title on First Line */}
      <Box component="section" sx={{ ...section, pt: { xs: 8, md: 10 }, pb: { xs: 6, md: 10 }, overflow: 'hidden' }}>
        <Box sx={inner}>
          {/* FIRST LINE: Chip + Title / Headline */}
          <Box sx={{ mb: { xs: 4, lg: 6 } }}>
            <Chip
              label="Built for operational businesses"
              sx={{ mb: 2.5, bgcolor: 'rgba(255,107,74,.1)', color: '#d9573a', fontWeight: 800 }}
            />
            <Typography
              component="h1"
              sx={{
                fontFamily: 'var(--font-syne)',
                color: 'var(--av-ink)',
                fontWeight: 700,
                fontSize: 'clamp(3.1rem,6vw,6.5rem)',
                lineHeight: .94,
                letterSpacing: '-.075em',
                maxWidth: 1100,
              }}
            >
              One ERP platform to run your entire business.
            </Typography>
          </Box>

          {/* SECOND LINE: Content Intro (Left) & Hero Image (Right) */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: '1fr 1.05fr' },
              gap: { xs: 6, lg: 8 },
              alignItems: 'center',
            }}
          >
            <Box>
              <Typography
                sx={{
                  color: 'var(--av-text)',
                  fontSize: { xs: '1.08rem', md: '1.28rem' },
                  lineHeight: 1.7,
                  maxWidth: 720,
                }}
              >
                Altavisor connects customers, quotations, jobs, production, purchasing, teams and finance in one operational system. Whether you run a printing company, construction business, manufacturing operation, HVAC team or field-service organization, Altavisor helps you follow work from the first customer request through delivery, invoicing and profitability review.
              </Typography>

              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 4 }}>
                <Button
                  component={Link}
                  href="/contact?intent=demo"
                  variant="contained"
                  endIcon={<ArrowForwardRounded />}
                  sx={{ bgcolor: '#ff6b4a', color: '#fff', '&:hover': { bgcolor: '#e85d3f' } }}
                >
                  Request a demo
                </Button>
                <Button
                  component={Link}
                  href="/industries"
                  variant="outlined"
                  sx={{ borderColor: 'var(--av-line-strong)', color: 'var(--av-ink)' }}
                >
                  Explore industries
                </Button>
              </Box>

              <Box sx={{ display: 'flex', gap: 2.5, flexWrap: 'wrap', mt: 4 }}>
                {['Industry-aware pricing and workflows', 'Role-based operational control', 'Guided implementation and migration'].map((x) => (
                  <Typography
                    key={x}
                    sx={{ display: 'flex', alignItems: 'center', gap: .6, color: 'var(--av-muted)', fontSize: '.86rem' }}
                  >
                    <CheckRounded sx={{ fontSize: 17, color: '#26866a' }} />
                    {x}
                  </Typography>
                ))}
              </Box>
            </Box>

            <Box
              sx={{
                width: '100%',
                display: 'flex',
                justify: 'center',
                alignItems: 'center',
                transform: { lg: 'scale(1.15)' },
                transformOrigin: 'center center',
              }}
            >
              <IllustrationCard
                src="/illustrations/hero_erp_transparent.png"
                alt="Altavisor ERP Operations Illustration"
                aspectRatio="1.05/1"
                plain
                priority
              />
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Interactive Workflow Stepper Bar */}
      <Box component="section" sx={{ px: { xs: 2, md: 4 }, py: { xs: 6, md: 8 } }}>
        <Box sx={inner}>
          <Eyebrow>End-to-End Execution</Eyebrow>
          <Typography
            component="h2"
            sx={{
              fontFamily: 'var(--font-syne)',
              color: 'var(--av-ink)',
              fontSize: 'clamp(2.2rem,4vw,3.8rem)',
              fontWeight: 700,
              letterSpacing: '-.05em',
              mb: 4,
            }}
          >
            How Altavisor connects your business lifecycle.
          </Typography>
          <InteractiveWorkflowStepper />
        </Box>
      </Box>

      {/* Disconnected Tools Section */}
      <Box component="section" sx={{ ...section, bgcolor: 'var(--av-section-alt)' }}>
        <Box sx={inner}>
          <Eyebrow>When disconnected tools become the problem</Eyebrow>
          <Typography
            component="h2"
            sx={{
              fontFamily: 'var(--font-syne)',
              color: 'var(--av-ink)',
              fontSize: 'clamp(2.4rem,4.5vw,4.7rem)',
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: '-.06em',
              maxWidth: 900,
            }}
          >
            Operational clarity starts with one source of truth.
          </Typography>
          <Typography sx={{ color: 'var(--av-text)', fontSize: '1.08rem', lineHeight: 1.75, maxWidth: 760, mt: 3 }}>
            Many growing businesses do not lack software. They lack continuity between systems. Altavisor is designed to preserve the business context from the first customer conversation through operational delivery and financial reporting.
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3,1fr)' }, gap: 2, mt: 6 }}>
            {[
              'Teams re-enter customer, item and pricing data across spreadsheets, accounting tools and job systems.',
              'Purchasing, production and field updates move separately, leaving managers without a current view of work in progress.',
              'Invoices are delayed and margins are reconstructed after completion because actual job costs are not connected to the work.',
            ].map((x, i) => (
              <Box
                key={x}
                sx={{
                  p: 3.5,
                  bgcolor: 'var(--av-paper)',
                  border: '1px solid var(--av-line)',
                  borderRadius: 3,
                  transition: 'transform 0.25s ease',
                  '&:hover': { transform: 'translateY(-4px)' },
                }}
              >
                <Typography sx={{ color: '#ff6b4a', fontWeight: 800, fontSize: '.8rem' }}>0{i + 1}</Typography>
                <Typography sx={{ color: 'var(--av-ink)', fontSize: '1.15rem', fontWeight: 700, lineHeight: 1.55, mt: 2 }}>
                  {x}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Connected Platform & Visual Section */}
      <Box component="section" sx={section}>
        <Box sx={inner}>
          <Eyebrow>Connected platform</Eyebrow>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 3, flexWrap: 'wrap' }}>
            <Typography
              component="h2"
              sx={{
                fontFamily: 'var(--font-syne)',
                color: 'var(--av-ink)',
                fontSize: 'clamp(2.4rem,4vw,4.2rem)',
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: '-.055em',
                maxWidth: 760,
              }}
            >
              Every team works from the same business picture.
            </Typography>
            <Button component={Link} href="/product" endIcon={<ArrowForwardRounded />} sx={{ color: '#e85d3f' }}>
              View the complete product
            </Button>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 4, mt: 6, alignItems: 'center' }}>
            <ERPVisual />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,1fr)' }, gap: 2 }}>
              {modules.map(([title, copy, status]) => (
                <Box
                  key={title}
                  sx={{
                    p: 3,
                    border: '1px solid var(--av-line)',
                    borderRadius: 3,
                    bgcolor: 'var(--av-paper)',
                    transition: 'border-color 0.25s ease',
                    '&:hover': { borderColor: '#ff6b4a' },
                  }}
                >
                  <Chip
                    size="small"
                    label={status}
                    sx={{
                      bgcolor: status === 'Available' ? 'rgba(38,134,106,.1)' : 'rgba(245,191,66,.16)',
                      color: status === 'Available' ? '#237a5d' : '#9a6b00',
                      fontWeight: 800,
                      fontSize: '.66rem',
                    }}
                  />
                  <Typography component="h3" sx={{ color: 'var(--av-ink)', fontWeight: 800, fontSize: '1.2rem', mt: 1.5 }}>
                    {title}
                  </Typography>
                  <Typography sx={{ color: 'var(--av-text)', mt: 1, fontSize: '.92rem', lineHeight: 1.6 }}>
                    {copy}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      {/* AI / Morgan Section */}
      <Box component="section" sx={{ ...section, bgcolor: '#101b28', color: '#fff' }}>
        <Box sx={{ ...inner, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 7, alignItems: 'center' }}>
          <Box>
            <Eyebrow>AI with operational context</Eyebrow>
            <Typography
              component="h2"
              sx={{
                fontFamily: 'var(--font-syne)',
                fontSize: 'clamp(2.4rem,4vw,4.4rem)',
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: '-.055em',
              }}
            >
              Meet Morgan, your ERP guide.
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,.7)', fontSize: '1.1rem', lineHeight: 1.75, mt: 3 }}>
              Describe how your business works. Morgan can map the challenge to Altavisor’s available ERP functions, suggest a practical workflow, and clearly identify anything that belongs on the roadmap. Recommendations are guidance—your team reviews and approves operational decisions.
            </Typography>
            <Button
              onClick={() => setChat(!chat)}
              variant="contained"
              startIcon={<AutoAwesomeRounded />}
              sx={{ mt: 4, bgcolor: '#ff6b4a' }}
            >
              {chat ? 'Close Morgan' : 'Ask Morgan about your ERP needs'}
            </Button>
          </Box>
          <Box>
            {chat ? (
              <MorganChat onClose={() => setChat(false)} />
            ) : (
              <Box
                sx={{
                  p: { xs: 3, md: 5 },
                  borderRadius: 4,
                  bgcolor: 'rgba(255,255,255,.06)',
                  border: '1px solid rgba(255,255,255,.12)',
                }}
              >
                {[
                  '“How can I see job profitability before invoicing?”',
                  '“Which modules would replace our quoting spreadsheet?”',
                  '“How should purchasing connect to production work?”',
                ].map((x, i) => (
                  <Box
                    key={x}
                    sx={{
                      p: 2.2,
                      mb: i < 2 ? 1.5 : 0,
                      borderRadius: 2,
                      bgcolor: i === 0 ? 'rgba(255,107,74,.16)' : 'rgba(255,255,255,.06)',
                      color: 'rgba(255,255,255,.85)',
                      fontWeight: 600,
                    }}
                  >
                    {x}
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      {/* Industries Showcase with Vector Illustrations */}
      <Box component="section" sx={{ ...section, bgcolor: 'var(--av-section-alt)' }}>
        <Box sx={inner}>
          <Eyebrow>Built around your industry</Eyebrow>
          <Typography
            component="h2"
            sx={{
              fontFamily: 'var(--font-syne)',
              color: 'var(--av-ink)',
              fontSize: 'clamp(2.4rem,4vw,4.2rem)',
              fontWeight: 700,
              letterSpacing: '-.055em',
            }}
          >
            ERP that understands how work gets done.
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(2,1fr)', lg: 'repeat(3,1fr)' },
              gap: 3,
              mt: 6,
            }}
          >
            {industries.map(([title, copy, href, imgSrc]) => (
              <Box
                component={Link}
                href={href}
                key={title}
                sx={{
                  bgcolor: 'var(--av-paper)',
                  border: '1px solid var(--av-line)',
                  borderRadius: 4,
                  overflow: 'hidden',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    borderColor: '#ff6b4a',
                    transform: 'translateY(-6px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                  },
                }}
              >
                <IllustrationCard src={imgSrc} alt={`${title} ERP Illustration`} aspectRatio="1.35/1" />
                <Box sx={{ p: 3.5, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography component="h3" sx={{ color: 'var(--av-ink)', fontWeight: 800, fontSize: '1.3rem' }}>
                      {title}
                    </Typography>
                    <Typography sx={{ color: 'var(--av-text)', lineHeight: 1.65, mt: 1, mb: 3 }}>{copy}</Typography>
                  </Box>
                  <Typography sx={{ color: '#e85d3f', fontWeight: 800, fontSize: '.88rem' }}>Explore solution →</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Implementation Services */}
      <Box component="section" sx={section}>
        <Box sx={{ ...inner, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '.8fr 1.2fr' }, gap: 7 }}>
          <Box>
            <Eyebrow>Implementation services</Eyebrow>
            <Typography
              component="h2"
              sx={{
                fontFamily: 'var(--font-syne)',
                color: 'var(--av-ink)',
                fontSize: 'clamp(2.4rem,4vw,4rem)',
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: '-.055em',
              }}
            >
              Software is only useful when it fits the operation.
            </Typography>
            <Typography sx={{ color: 'var(--av-text)', lineHeight: 1.75, mt: 3 }}>
              We map current processes, identify the records and controls that matter, configure the suitable modules, validate migrated data and prepare each user group for the new workflow. Custom work supports the ERP implementation rather than becoming a disconnected side project.
            </Typography>
          </Box>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            {[
              'Process discovery and solution design',
              'Module and permission configuration',
              'Data cleansing, mapping and migration',
              'Custom integrations and ERP APIs',
              'Role-specific training and adoption',
              'Managed company-specific hosting',
              'Workflow and document customization',
              'Go-live and ongoing operational support',
            ].map((x) => (
              <Box
                key={x}
                sx={{
                  display: 'flex',
                  gap: 1.2,
                  p: 2,
                  borderBottom: '1px solid var(--av-line)',
                  color: 'var(--av-ink)',
                  fontWeight: 700,
                }}
              >
                <CheckRounded sx={{ color: '#26866a' }} />
                {x}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Call to Action CTA */}
      <Box component="section" sx={{ ...section, pt: 4 }}>
        <Box
          sx={{
            ...inner,
            p: { xs: 4, md: 8 },
            borderRadius: 5,
            bgcolor: '#ff6b4a',
            color: '#fff',
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            gap: 4,
            flexWrap: 'wrap',
          }}
        >
          <Box>
            <Typography
              component="h2"
              sx={{
                fontFamily: 'var(--font-syne)',
                fontWeight: 700,
                fontSize: 'clamp(2.2rem,4vw,4rem)',
                letterSpacing: '-.055em',
              }}
            >
              See how Altavisor can fit your business.
            </Typography>
            <Typography sx={{ mt: 1, color: 'rgba(255,255,255,.82)' }}>
              Bring your current workflow. We’ll map the system around it.
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
            <Button component={Link} href="/contact?intent=demo" variant="contained" sx={{ bgcolor: '#101b28' }}>
              Request a demo
            </Button>
            <Button component={Link} href="/contact" variant="outlined" sx={{ borderColor: 'rgba(255,255,255,.6)', color: '#fff' }}>
              Contact sales
            </Button>
          </Box>
        </Box>
      </Box>
    </SiteShell>
  );
}
