'use client';
import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import { MAX_EMAIL, MAX_ENQUIRY, MAX_FIELD, MAX_NAME } from '@/lib/limits';

const industries = ['Printing / signage', 'Construction', 'Manufacturing', 'HVAC', 'Field service', 'Plumbing / electrical', 'Other service business'];
const sizes = ['1–10', '11–50', '51–200', '201–500', '500+'];
const interests = ['Customers & CRM', 'Sales & quotations', 'Jobs & production', 'Purchasing', 'Finance & accounting', 'Implementation / migration', 'Not sure yet'];

export default function DemoForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Hold the element: React clears `currentTarget` once the handler returns,
    // so it is no longer readable after the first await.
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setState('sending');
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!r.ok) throw new Error(`Request failed with status ${r.status}`);
    } catch {
      setState('error');
      return;
    }
    form.reset();
    setState('sent');
  }

  return (
    <Box
      component="form"
      onSubmit={submit}
      sx={{
        p: { xs: 2.5, md: 4 },
        borderRadius: 4,
        bgcolor: 'var(--to-paper)',
        border: '1px solid var(--to-line)',
        display: 'grid',
        gap: 2,
      }}
    >
      <Typography component="h2" sx={{ color: 'var(--to-ink)', fontWeight: 800, fontSize: '1.7rem' }}>
        Tell us about your operation
      </Typography>

      <Box aria-live="polite">
        {state === 'sent' && <Alert severity="success">Thank you. Our ERP team will follow up to arrange the next step.</Alert>}
        {state === 'error' && <Alert severity="error">We could not send this request. Please email hello@ternoak.com.</Alert>}
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
        <TextField name="name" label="Name" required inputProps={{ maxLength: MAX_NAME }} />
        <TextField name="businessName" label="Business name" required inputProps={{ maxLength: MAX_FIELD }} />
        <TextField name="email" label="Work email" type="email" required inputProps={{ maxLength: MAX_EMAIL }} />
        <TextField name="phone" label="Phone (optional)" inputProps={{ maxLength: MAX_FIELD }} />
        <TextField name="industry" select label="Industry" required defaultValue="">
          {industries.map((x) => (
            <MenuItem value={x} key={x}>{x}</MenuItem>
          ))}
        </TextField>
        <TextField name="companySize" select label="Company size" required defaultValue="">
          {sizes.map((x) => (
            <MenuItem value={x} key={x}>{x}</MenuItem>
          ))}
        </TextField>
        <TextField name="expectedUsers" label="Expected users" type="number" inputProps={{ min: 1 }} />
        <TextField name="currentSystem" label="Current system" inputProps={{ maxLength: MAX_FIELD }} />
      </Box>

      <TextField name="areasOfInterest" select label="Primary area of interest" required defaultValue="">
        {interests.map((x) => (
          <MenuItem value={x} key={x}>{x}</MenuItem>
        ))}
      </TextField>
      <TextField
        name="preferredDemoTime"
        label="Preferred demo time (optional)"
        placeholder="e.g. Weekday afternoons, Eastern Time"
        inputProps={{ maxLength: MAX_FIELD }}
      />
      <TextField name="message" label="What would you like to improve?" required multiline rows={4} inputProps={{ maxLength: MAX_ENQUIRY }} />

      <Button type="submit" variant="contained" disabled={state === 'sending'} sx={{ bgcolor: '#B84F2D', py: 1.5 }}>
        {state === 'sending' ? 'Sending…' : 'Request a demo'}
      </Button>
      <Typography sx={{ color: 'var(--to-muted)', fontSize: '.78rem' }}>
        We use these details only to respond to your request and prepare a relevant conversation. See our{' '}
        <Link href="/privacy" style={{ color: 'inherit' }}>privacy page</Link>.
      </Typography>
    </Box>
  );
}
