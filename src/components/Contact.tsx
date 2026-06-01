'use client';
import { useState, useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import { useTheme } from '@mui/material/styles';
import SectionLabel from './SectionLabel';

const serviceOptions = [
  'Custom Web App Development',
  'Mobile App Development',
  'AI Integration & Automation',
  'UI/UX Design',
  'Cloud / DevOps & Hosting',
  'Security & Code Review',
  'Workflow Automation',
  'Other',
];
const infraOptions = ['Cloud (AWS / GCP / Azure)', 'Bare Metal / Self-Hosted', 'Hybrid', 'Not sure yet'];

const contactItems = [
  { icon: '📧', title: 'Email Us', desc: 'hello@altavisor.com · Replies within 24 hours' },
  { icon: '📍', title: 'Based In', desc: 'Waterloo, Ontario, Canada · Remote-first globally' },
  { icon: '🤝', title: 'Client Partnership Model', desc: "You're an active project member from day one — not just a client waiting for deliverables." },
  { icon: '☁️', title: 'Any Infrastructure', desc: 'AWS, GCP, Azure, hybrid cloud, or bare metal — we deliver under any condition.' },
];

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const formRef = useRef<HTMLFormElement>(null);
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const borderSubtle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
  const iconBoxBg = isLight ? '#ffffff' : '#131313';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const form = e.currentTarget;
    const data = {
      firstName: (form.elements.namedItem('firstName') as HTMLInputElement).value,
      lastName: (form.elements.namedItem('lastName') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      company: (form.elements.namedItem('company') as HTMLInputElement).value,
      service: (form.elements.namedItem('service') as HTMLSelectElement).value,
      infrastructure: (form.elements.namedItem('infrastructure') as HTMLSelectElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };

    const formId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
    if (!formId) {
      setStatus('error');
      return;
    }

    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus('success');
        formRef.current?.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <Box
      component="section"
      id="contact"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: isLight ? '#f1f0ee' : '#0e0e0e' }}
    >
      <SectionLabel>Get In Touch</SectionLabel>
      <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 6 }}>
        Tell Us Your Problem.<br />We&apos;ll Tell You How to Solve It.
      </Typography>

      <Grid container spacing={{ xs: 6, md: 10 }}>
        {/* Left */}
        <Grid item xs={12} md={5}>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, fontWeight: 300, mb: 4 }}>
            Describe your problem and we&apos;ll schedule a free problem-solving session. No commitment — just a real conversation about what you&apos;re trying to solve and whether we&apos;re the right team to solve it.
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            {contactItems.map((c) => (
              <Box key={c.title} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                <Box
                  sx={{
                    width: 42, height: 42, borderRadius: '10px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.1rem', flexShrink: 0,
                    background: iconBoxBg,
                    border: `1px solid ${borderSubtle}`,
                  }}
                >
                  {c.icon}
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '0.9rem', fontWeight: 600, mb: 0.25 }}>{c.title}</Typography>
                  <Typography sx={{ fontSize: '0.82rem', color: 'text.secondary', lineHeight: 1.6 }}>{c.desc}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Grid>

        {/* Form */}
        <Grid item xs={12} md={7}>
          {status === 'success' ? (
            <Box
              sx={{
                textAlign: 'center', py: 8,
                border: '1px solid rgba(0,194,203,0.3)',
                borderRadius: 3, background: 'rgba(0,194,203,0.05)',
              }}
            >
              <Typography sx={{ fontSize: '3rem', mb: 2 }}>🎉</Typography>
              <Typography variant="h5" sx={{ mb: 1 }}>Message Sent!</Typography>
              <Typography sx={{ color: 'text.secondary' }}>We'll reach out within 24 hours to schedule a discovery call.</Typography>
              <Button
                onClick={() => setStatus('idle')}
                sx={{ mt: 3, color: '#00c2cb', textDecoration: 'underline', textUnderlineOffset: 3 }}
              >
                Send another message
              </Button>
            </Box>
          ) : (
            <Box
              component="form"
              ref={formRef}
              onSubmit={handleSubmit}
              sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
            >
              {status === 'error' && (
                <Alert
                  severity="error"
                  sx={{ background: 'rgba(239,68,68,0.1)', color: '#fca5a5', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 2 }}
                  onClose={() => setStatus('idle')}
                >
                  Something went wrong. Please try again or email us at hello@altavisor.com.
                </Alert>
              )}

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="First Name" name="firstName" placeholder="First Name" required variant="outlined" />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Last Name" name="lastName" placeholder="Last Name" required variant="outlined" />
                </Grid>
              </Grid>
              <TextField fullWidth label="Email Address" name="email" type="email" placeholder="you@company.com" required variant="outlined" />
              <TextField fullWidth label="Company / Project Name" name="company" placeholder="Acme Corp." variant="outlined" />
              <TextField
                fullWidth select label="Service Needed" name="service" defaultValue="" variant="outlined"
                SelectProps={{ displayEmpty: true }}
              >
                <MenuItem value="" disabled>Select a service...</MenuItem>
                {serviceOptions.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
              </TextField>
              <TextField fullWidth select label="Infrastructure Preference" name="infrastructure" defaultValue="Cloud (AWS / GCP / Azure)" variant="outlined">
                {infraOptions.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
              </TextField>
              <TextField
                fullWidth multiline rows={4}
                name="message"
                label="Tell Us About Your Project"
                placeholder="Describe your project, timeline, and any specific requirements..."
                variant="outlined"
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={status === 'loading'}
                sx={{
                  background: '#00c2cb', color: '#080808',
                  fontWeight: 700, py: 1.5,
                  '&:hover': { background: '#00c2cb', opacity: 0.85, transform: 'translateY(-2px)', boxShadow: '0 8px 30px rgba(0,194,203,0.3)' },
                  '&:disabled': { background: 'rgba(0,194,203,0.4)', color: '#080808' },
                  transition: 'all 0.25s',
                }}
              >
                {status === 'loading' ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CircularProgress size={18} sx={{ color: '#080808' }} />
                    Sending...
                  </Box>
                ) : (
                  'Send Message →'
                )}
              </Button>
            </Box>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
