'use client';
import { useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import SectionLabel from './SectionLabel';

const EMAIL = 'hello@altavisor.com';
const serviceOptions = ['Custom software', 'Applied AI', 'Mobile product', 'Cloud and DevOps', 'Product design', 'Not sure yet'];
type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const formId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

    if (!formId) {
      setStatus('error');
      return;
    }

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Submission failed');
      setStatus('success');
      formRef.current?.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <Box component="section" id="contact" sx={{ px: { xs: 2, md: '5vw' }, py: { xs: 9, md: 14 }, background: 'var(--av-bg)' }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.86fr 1.14fr' }, gap: { xs: 5, md: 9 } }}>
        <Box>
          <SectionLabel>Get in touch</SectionLabel>
          <Typography variant="h2" sx={{ color: 'var(--av-ink)', fontSize: 'clamp(2.4rem, 5vw, 4.7rem)', lineHeight: 0.98, mb: 2.4 }}>
            Tell us what needs to work better.
          </Typography>
          <Typography sx={{ color: 'var(--av-text)', fontSize: '1.08rem', lineHeight: 1.75, maxWidth: 500, mb: 4 }}>
            A useful first conversation does not need a perfect brief. Bring the bottleneck, the idea, or the half-formed question and we will help make the next step clear.
          </Typography>
          <Box sx={{ display: 'grid', gap: 1.8 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.3 }}>
              <EmailOutlinedIcon sx={{ color: '#ef5b42' }} />
              <Typography sx={{ color: 'var(--av-text)', fontSize: '1rem', fontWeight: 600 }}>{EMAIL}</Typography>
              <Tooltip title={copied ? 'Copied!' : 'Copy email'} placement="top">
                <IconButton
                  onClick={copyEmail}
                  size="small"
                  aria-label="Copy email address"
                  sx={{ color: copied ? '#1f9277' : 'var(--av-muted)', p: 0.4, '&:hover': { color: 'var(--av-ink)' } }}
                >
                  {copied ? <CheckCircleRoundedIcon sx={{ fontSize: 16 }} /> : <ContentCopyRoundedIcon sx={{ fontSize: 16 }} />}
                </IconButton>
              </Tooltip>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.3 }}><LocationOnOutlinedIcon sx={{ color: '#5147d9' }} /><Typography sx={{ color: 'var(--av-text)', fontSize: '1rem', fontWeight: 600 }}>Waterloo, Ontario | Remote worldwide</Typography></Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.3 }}><AccessTimeRoundedIcon sx={{ color: '#1f9277' }} /><Typography sx={{ color: 'var(--av-text)', fontSize: '1rem', fontWeight: 600 }}>A first response within 24 hours</Typography></Box>
          </Box>
        </Box>

        <Box sx={{ p: { xs: 2.5, sm: 3.5 }, borderRadius: '22px', background: 'var(--av-paper)', border: '1px solid var(--av-line)', boxShadow: '0 20px 48px var(--av-shadow)' }}>
          {status === 'success' ? (
            <Box sx={{ display: 'grid', placeItems: 'center', textAlign: 'center', minHeight: 360, px: 2 }}>
              <Box>
                <CheckCircleRoundedIcon sx={{ fontSize: 58, color: '#1f9277', display: 'block', mx: 'auto', mb: 2 }} />
                <Typography variant="h4" sx={{ color: 'var(--av-ink)', mb: 1 }}>Message sent.</Typography>
                <Typography sx={{ color: 'var(--av-text)', lineHeight: 1.7, mb: 2 }}>We will be in touch within 24 hours.</Typography>
                <Button onClick={() => setStatus('idle')} sx={{ color: '#ef5b42' }}>Send another message</Button>
              </Box>
            </Box>
          ) : (
            <Box component="form" ref={formRef} onSubmit={handleSubmit} sx={{ display: 'grid', gap: 1.6 }}>
              <Typography variant="h5" sx={{ color: 'var(--av-ink)', mb: 0.4 }}>Start the conversation</Typography>
              <Typography sx={{ color: 'var(--av-muted)', fontSize: '0.98rem', lineHeight: 1.6, mb: 1 }}>A few details are enough to get started.</Typography>
              {status === 'error' && (
                <Alert severity="error" onClose={() => setStatus('idle')}>Something went wrong. Please email hello@altavisor.com.</Alert>
              )}
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.6 }}>
                <TextField label="Name" name="name" required fullWidth />
                <TextField label="Email" name="email" type="email" required fullWidth />
              </Box>
              <TextField label="Company or project" name="company" fullWidth />
              <TextField select label="What can we help with?" name="service" defaultValue="" fullWidth>
                {serviceOptions.map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}
              </TextField>
              <TextField label="Tell us a little about the problem" name="message" multiline rows={4} fullWidth />
              <Button
                type="submit"
                variant="contained"
                size="large"
                endIcon={status === 'loading' ? undefined : <ArrowForwardRoundedIcon />}
                disabled={status === 'loading'}
                sx={{ mt: 0.5, color: '#ffffff', background: 'var(--av-action)', '&:hover': { background: 'var(--av-action-hover)' } }}
              >
                {status === 'loading' ? <CircularProgress size={20} sx={{ color: '#ffffff' }} /> : 'Send your message'}
              </Button>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}
