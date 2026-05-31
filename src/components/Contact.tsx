'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import SectionLabel from './SectionLabel';

const serviceOptions = ['Web App Development', 'Cloud / DevOps', 'ERP System', 'UI/UX Design', 'Bare Metal Deployment', 'Other'];
const infraOptions = ['Cloud (AWS / GCP / Azure)', 'Bare Metal / Self-Hosted', 'Hybrid', 'Not sure yet'];

const contactItems = [
  { icon: '📧', title: 'Email Us', desc: 'hello@altavisor.com · Replies within 24 hours' },
  { icon: '📍', title: 'Based In', desc: 'Waterloo, Ontario, Canada · Remote-first globally' },
  { icon: '🤝', title: 'Client Partnership Model', desc: "You're an active project member from day one — not just a client waiting for deliverables." },
  { icon: '☁️', title: 'Any Infrastructure', desc: 'AWS, GCP, Azure, hybrid cloud, or bare metal — we deliver under any condition.' },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Box
      component="section"
      id="contact"
      sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: '5vw' }, background: '#0e0e0e' }}
    >
      <SectionLabel>Get In Touch</SectionLabel>
      <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 6 }}>
        Ready to Build Something<br />That Lasts?
      </Typography>

      <Grid container spacing={{ xs: 6, md: 10 }}>
        {/* Left */}
        <Grid item xs={12} md={5}>
          <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, fontWeight: 300, mb: 4 }}>
            Tell us about your project and we'll schedule a discovery call. No commitment — just a real conversation about what you're building and how we can help.
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            {contactItems.map((c) => (
              <Box key={c.title} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                <Box
                  sx={{
                    width: 42, height: 42, borderRadius: '10px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.1rem', flexShrink: 0,
                    background: '#131313', border: '1px solid rgba(255,255,255,0.08)',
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
          {submitted ? (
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
            </Box>
          ) : (
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="First Name" placeholder="First Name" required variant="outlined" />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Last Name" placeholder="Last Name" required variant="outlined" />
                </Grid>
              </Grid>
              <TextField fullWidth label="Email Address" type="email" placeholder="you@company.com" required variant="outlined" />
              <TextField fullWidth label="Company / Project Name" placeholder="Acme Corp." variant="outlined" />
              <TextField
                fullWidth select label="Service Needed" defaultValue="0" variant="outlined"
                SelectProps={{ displayEmpty: true }}
              >
                <MenuItem value="" disabled>Select a service...</MenuItem>
                {serviceOptions.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
              </TextField>
              <TextField fullWidth select label="Infrastructure Preference" defaultValue="Cloud (AWS / GCP / Azure)" variant="outlined">
                {infraOptions.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
              </TextField>
              <TextField
                fullWidth multiline rows={4}
                label="Tell Us About Your Project"
                placeholder="Describe your project, timeline, and any specific requirements..."
                variant="outlined"
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                sx={{
                  background: '#00c2cb', color: '#080808',
                  fontWeight: 700, py: 1.5,
                  '&:hover': { background: '#00c2cb', opacity: 0.85, transform: 'translateY(-2px)', boxShadow: '0 8px 30px rgba(0,194,203,0.3)' },
                  transition: 'all 0.25s',
                }}
              >
                Send Message →
              </Button>
            </Box>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
