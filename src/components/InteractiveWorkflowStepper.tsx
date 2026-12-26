'use client';
import { useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import PrecisionManufacturingRounded from '@mui/icons-material/PrecisionManufacturingRounded';
import AccountBalanceWalletRounded from '@mui/icons-material/AccountBalanceWalletRounded';

type CapabilityStatus = 'Available' | 'In development' | 'Planned';

const statusColor: Record<CapabilityStatus, { fg: string; bg: string }> = {
  Available: { fg: '#237a5d', bg: 'rgba(38,134,106,.12)' },
  'In development': { fg: '#9a6b00', bg: 'rgba(245,191,66,.18)' },
  Planned: { fg: '#5c6b7a', bg: 'rgba(92,107,122,.12)' },
};

const steps: Array<{
  num: string;
  title: string;
  icon: typeof ReceiptLongRounded;
  subtitle: string;
  description: string;
  badge: string;
  capabilities: Array<{ label: string; status: CapabilityStatus }>;
}> = [
  {
    num: '01',
    title: 'Quotation & Customer Order',
    icon: ReceiptLongRounded,
    subtitle: 'Commercial Context',
    description:
      'Define customers, services, group discounts, and dimensional print or service pricing. Convert accepted quotations into priced work orders without re-entering the same line-item data.',
    badge: 'Quotation → Work Order',
    capabilities: [
      { label: 'Dimensional, area and off-cut pricing', status: 'Available' },
      { label: 'Customer-group discounts and minimum charges', status: 'Available' },
      { label: 'Quotation to sales order without re-entry', status: 'Available' },
    ],
  },
  {
    num: '02',
    title: 'Job Routing & Cost Capture',
    icon: PrecisionManufacturingRounded,
    subtitle: 'Operational Execution',
    description:
      'Route work to printing, cutting, or field service departments. Record labour time, material consumption, ink usage and other job costs directly against the active job.',
    badge: 'Production Records',
    capabilities: [
      { label: 'Department routing and job dependencies', status: 'Available' },
      { label: 'Material, ink, machine, labour and waste capture', status: 'Available' },
      { label: 'Automatic stock deduction from a warehouse ledger', status: 'Planned' },
    ],
  },
  {
    num: '03',
    title: 'Invoicing & Profitability Review',
    icon: AccountBalanceWalletRounded,
    subtitle: 'Financial Realization',
    description:
      'Compare estimated revenue and cost against recorded production costs before closing the job. Issue invoices, record payments, and post to accounts receivable in the same system.',
    badge: 'Estimated vs Actual Profitability',
    capabilities: [
      { label: 'Estimated-versus-actual cost by job', status: 'Available' },
      { label: 'Invoicing, payments and accounts receivable', status: 'Available' },
      { label: 'Cross-module analytical reporting', status: 'In development' },
    ],
  },
];

export default function InteractiveWorkflowStepper() {
  const [activeStep, setActiveStep] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Roving tabindex: arrows move focus and selection between steps, Home/End jump to the ends.
  function onTabKeyDown(e: React.KeyboardEvent, idx: number) {
    const last = steps.length - 1;
    let next: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = idx === last ? 0 : idx + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = idx === 0 ? last : idx - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    setActiveStep(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <Box sx={{ width: '100%', mx: 'auto' }}>
      {/* Stepper Header Navigation Tabs */}
      <Box
        role="tablist"
        aria-label="Business lifecycle stages"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 2,
          mb: 4,
        }}
      >
        {steps.map((step, idx) => {
          const isActive = idx === activeStep;
          const IconComp = step.icon;
          return (
            <Box
              key={step.num}
              component="button"
              type="button"
              role="tab"
              id={`workflow-tab-${idx}`}
              aria-selected={isActive}
              aria-controls={`workflow-panel-${idx}`}
              tabIndex={isActive ? 0 : -1}
              ref={(el: HTMLButtonElement | null) => {
                tabRefs.current[idx] = el;
              }}
              onClick={() => setActiveStep(idx)}
              onKeyDown={(e: React.KeyboardEvent) => onTabKeyDown(e, idx)}
              sx={{
                font: 'inherit',
                textAlign: 'left',
                width: '100%',
                p: 3,
                borderRadius: 4,
                bgcolor: isActive ? '#B84F2D' : 'var(--to-paper)',
                color: isActive ? '#ffffff' : 'var(--to-ink)',
                border: '1px solid',
                borderColor: isActive ? '#B84F2D' : 'var(--to-line)',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                boxShadow: isActive ? '0 12px 30px rgba(184,79,45,0.3)' : 'none',
                transform: isActive ? 'translateY(-2px)' : 'none',
                '&:hover': { borderColor: '#B84F2D' },
                '&:focus-visible': { outline: '3px solid #28171D', outlineOffset: 2 },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography component="span" sx={{ fontSize: '.8rem', fontWeight: 800, opacity: isActive ? 0.9 : 0.6 }}>
                  STEP {step.num}
                </Typography>
                <IconComp sx={{ fontSize: 24, color: isActive ? '#ffffff' : 'var(--to-accent)' }} />
              </Box>

              <Typography
                component="span"
                sx={{
                  display: 'block',
                  fontFamily: 'var(--font-syne)',
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  lineHeight: 1.2,
                  mb: 0.5,
                }}
              >
                {step.title}
              </Typography>
              <Typography
                component="span"
                sx={{ display: 'block', fontSize: '.78rem', fontWeight: 600, opacity: isActive ? 0.85 : 0.7 }}
              >
                {step.subtitle}
              </Typography>
            </Box>
          );
        })}
      </Box>

      {/* Active Step Content Showcase Box */}
      <Box
        role="tabpanel"
        id={`workflow-panel-${activeStep}`}
        aria-labelledby={`workflow-tab-${activeStep}`}
        sx={{
          p: { xs: 3.5, md: 5 },
          borderRadius: 5,
          bgcolor: 'var(--to-paper)',
          border: '1px solid var(--to-line)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.04)',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.2fr 0.8fr' },
          gap: 4,
          alignItems: 'center',
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
            <Box
              sx={{
                px: 2,
                py: 0.5,
                borderRadius: 2,
                bgcolor: 'rgba(184,79,45,0.12)',
                color: 'var(--to-accent)',
                fontSize: '.75rem',
                fontWeight: 800,
              }}
            >
              {steps[activeStep].badge}
            </Box>
          </Box>

          <Typography
            component="h3"
            sx={{
              fontFamily: 'var(--font-syne)',
              fontSize: { xs: '1.6rem', md: '2.2rem' },
              fontWeight: 700,
              color: 'var(--to-ink)',
              letterSpacing: '-.03em',
              mb: 2,
            }}
          >
            {steps[activeStep].title}
          </Typography>

          <Typography sx={{ color: 'var(--to-text)', fontSize: '1.05rem', lineHeight: 1.7, mb: 3 }}>
            {steps[activeStep].description}
          </Typography>

          {/* Step indicator buttons */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {steps.map((s, i) => (
                <Box
                  key={s.num}
                  component="button"
                  type="button"
                  aria-label={`Show step ${s.num}: ${s.title}`}
                  onClick={() => setActiveStep(i)}
                  sx={{
                    p: 0,
                    border: 'none',
                    width: i === activeStep ? 24 : 8,
                    height: 8,
                    borderRadius: 4,
                    bgcolor: i === activeStep ? '#B84F2D' : 'var(--to-line-strong)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:focus-visible': { outline: '3px solid #28171D', outlineOffset: 3 },
                  }}
                />
              ))}
            </Box>
            <Box
              component="button"
              type="button"
              onClick={() => setActiveStep((activeStep + 1) % steps.length)}
              sx={{
                font: 'inherit',
                bgcolor: 'transparent',
                border: 'none',
                p: 0,
                fontSize: '.85rem',
                fontWeight: 700,
                color: 'var(--to-accent)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                ml: 2,
                '&:hover': { color: 'var(--to-accent)' },
                '&:focus-visible': { outline: '3px solid #28171D', outlineOffset: 3 },
              }}
            >
              Next step <ArrowForwardRounded sx={{ fontSize: 16 }} />
            </Box>
          </Box>
        </Box>

        {/* Capability status sidebar */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            p: 3,
            borderRadius: 4,
            bgcolor: 'var(--to-soft-alt)',
            border: '1px solid var(--to-line)',
          }}
        >
          <Typography
            sx={{
              fontSize: '.75rem',
              fontWeight: 800,
              color: 'var(--to-muted)',
              letterSpacing: '.08em',
              textTransform: 'uppercase',
            }}
          >
            Capability status
          </Typography>
          {steps[activeStep].capabilities.map((c) => (
            <Box
              key={c.label}
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: 'var(--to-paper)',
                border: '1px solid var(--to-line)',
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
              }}
            >
              <Typography sx={{ fontSize: '.88rem', fontWeight: 600, color: 'var(--to-ink)', lineHeight: 1.45 }}>
                {c.label}
              </Typography>
              <Typography
                component="span"
                sx={{
                  alignSelf: 'flex-start',
                  px: 1.2,
                  py: 0.3,
                  borderRadius: 1.5,
                  fontSize: '.68rem',
                  fontWeight: 800,
                  color: statusColor[c.status].fg,
                  bgcolor: statusColor[c.status].bg,
                }}
              >
                {c.status}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
