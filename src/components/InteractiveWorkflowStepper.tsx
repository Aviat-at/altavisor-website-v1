'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import ReceiptLongRounded from '@mui/icons-material/ReceiptLongRounded';
import PrecisionManufacturingRounded from '@mui/icons-material/PrecisionManufacturingRounded';
import AccountBalanceWalletRounded from '@mui/icons-material/AccountBalanceWalletRounded';

const steps = [
  {
    num: '01',
    title: 'Quotation & Customer Order',
    icon: ReceiptLongRounded,
    subtitle: 'Commercial Context',
    description:
      'Define customers, services, group discounts, and dimensional print or service pricing. Instantly convert accepted quotations into priced work orders without data re-entry.',
    badge: 'Quotation → Work Order',
    metrics: [
      { label: 'Avg Quote Speed', val: '< 2 mins' },
      { label: 'Pricing Accuracy', val: '100%' },
    ],
  },
  {
    num: '02',
    title: 'Job Routing & Cost Capture',
    icon: PrecisionManufacturingRounded,
    subtitle: 'Operational Execution',
    description:
      'Route work to printing, cutting, or field service departments. Track labor time, material width/length, ink consumption, and subcontractor fees directly against the active job.',
    badge: 'Real-time Production Ledger',
    metrics: [
      { label: 'Work Orders Tracked', val: 'Live' },
      { label: 'Cost Variance', val: '< 1.2%' },
    ],
  },
  {
    num: '03',
    title: 'Invoicing & Profitability Review',
    icon: AccountBalanceWalletRounded,
    subtitle: 'Financial Realization',
    description:
      'Compare estimated revenue and cost against actual production expenses before closing. Issue invoices, record payments, and sync accounts receivable in one seamless step.',
    badge: 'Estimated vs Actual Profitability',
    metrics: [
      { label: 'Time to Invoice', val: 'Same Day' },
      { label: 'Margin Control', val: 'Automated' },
    ],
  },
];

export default function InteractiveWorkflowStepper() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <Box sx={{ width: '100%', mx: 'auto' }}>
      {/* Stepper Header Navigation Tabs */}
      <Box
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
              onClick={() => setActiveStep(idx)}
              sx={{
                p: 3,
                borderRadius: 4,
                bgcolor: isActive ? '#ff6b4a' : 'var(--av-paper)',
                color: isActive ? '#ffffff' : 'var(--av-ink)',
                border: '1px solid',
                borderColor: isActive ? '#ff6b4a' : 'var(--av-line)',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                boxShadow: isActive ? '0 12px 30px rgba(255,107,74,0.3)' : 'none',
                transform: isActive ? 'translateY(-2px)' : 'none',
                '&:hover': {
                  borderColor: '#ff6b4a',
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography
                  sx={{
                    fontSize: '.8rem',
                    fontWeight: 800,
                    opacity: isActive ? 0.9 : 0.6,
                  }}
                >
                  STEP {step.num}
                </Typography>
                <IconComp sx={{ fontSize: 24, color: isActive ? '#ffffff' : '#ff6b4a' }} />
              </Box>

              <Typography
                sx={{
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
                sx={{
                  fontSize: '.78rem',
                  fontWeight: 600,
                  opacity: isActive ? 0.85 : 0.7,
                }}
              >
                {step.subtitle}
              </Typography>
            </Box>
          );
        })}
      </Box>

      {/* Active Step Content Showcase Box */}
      <Box
        sx={{
          p: { xs: 3.5, md: 5 },
          borderRadius: 5,
          bgcolor: 'var(--av-paper)',
          border: '1px solid var(--av-line)',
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
                bgcolor: 'rgba(255,107,74,0.12)',
                color: '#d9573a',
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
              color: 'var(--av-ink)',
              letterSpacing: '-.03em',
              mb: 2,
            }}
          >
            {steps[activeStep].title}
          </Typography>

          <Typography
            sx={{
              color: 'var(--av-text)',
              fontSize: '1.05rem',
              lineHeight: 1.7,
              mb: 3,
            }}
          >
            {steps[activeStep].description}
          </Typography>

          {/* Step indicator buttons */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {steps.map((_, i) => (
                <Box
                  key={i}
                  onClick={() => setActiveStep(i)}
                  sx={{
                    width: i === activeStep ? 24 : 8,
                    height: 8,
                    borderRadius: 4,
                    bgcolor: i === activeStep ? '#ff6b4a' : 'var(--av-line-strong)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </Box>
            <Typography
              onClick={() => setActiveStep((activeStep + 1) % steps.length)}
              sx={{
                fontSize: '.85rem',
                fontWeight: 700,
                color: '#ff6b4a',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                ml: 2,
                '&:hover': { color: '#e85d3f' },
              }}
            >
              Next step <ArrowForwardRounded sx={{ fontSize: 16 }} />
            </Typography>
          </Box>
        </Box>

        {/* Metric Highlights Sidebar */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            p: 3,
            borderRadius: 4,
            bgcolor: 'var(--av-soft-alt)',
            border: '1px solid var(--av-line)',
          }}
        >
          <Typography sx={{ fontSize: '.75rem', fontWeight: 800, color: 'var(--av-muted)', letterSpacing: '.08em', textTransform: 'uppercase' }}>
            Operational Impact
          </Typography>
          {steps[activeStep].metrics.map((m) => (
            <Box
              key={m.label}
              sx={{
                p: 2.5,
                borderRadius: 3,
                bgcolor: 'var(--av-paper)',
                border: '1px solid var(--av-line)',
                display: 'flex',
                alignItems: 'center',
                justify: 'space-between',
              }}
            >
              <Typography sx={{ fontSize: '.88rem', fontWeight: 600, color: 'var(--av-ink)' }}>{m.label}</Typography>
              <Typography sx={{ fontSize: '1.2rem', fontWeight: 800, color: '#ff6b4a' }}>{m.val}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
