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
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import SectionLabel from './SectionLabel';

const EMAIL = 'hello@ternoak.com';
const serviceOptions = ['Custom software', 'Applied AI', 'Mobile product', 'Cloud and DevOps', 'Product design', 'Not sure yet'];

type Status = 'idle' | 'loading' | 'morgan' | 'sending' | 'success' | 'error';

interface MorganAnalysis {
  problem: string;
  solution: string;
  encouragement: string;
}

interface FormValues {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

function TypingDots() {
  return (
    <Box sx={{
      display: 'flex', gap: '5px', alignItems: 'center', px: 0.5,
      '@keyframes blink': { '0%,80%,100%': { opacity: 0.2 }, '40%': { opacity: 1 } },
    }}>
      {[0, 0.18, 0.36].map((delay) => (
        <Box key={delay} component="span" sx={{
          width: 7, height: 7, borderRadius: '50%', background: 'var(--to-muted)',
          display: 'inline-block', animation: 'blink 1.2s infinite ease-in-out',
          animationDelay: `${delay}s`,
        }} />
      ))}
    </Box>
  );
}

function MorganAvatar() {
  return (
    <Box sx={{
      width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#B84F2D,#28171D)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}>
      <AutoAwesomeRoundedIcon sx={{ fontSize: 15, color: '#fff' }} />
    </Box>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);
  const [morganAnalysis, setMorganAnalysis] = useState<MorganAnalysis | null>(null);
  const [formValues, setFormValues] = useState<FormValues>({ name: '', email: '', company: '', service: '', message: '' });
  const [errorMessage, setErrorMessage] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleMorganCheck = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as unknown as FormValues;
    setFormValues(data);
    setStatus('loading');

    try {
      const res = await fetch('/api/morgan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setErrorMessage(body.error || 'Something went wrong. Please email hello@ternoak.com directly.');
        setStatus('error');
        return;
      }
      const analysis: MorganAnalysis = await res.json();
      setMorganAnalysis(analysis);
      setStatus('morgan');
    } catch {
      setErrorMessage('Something went wrong. Please email hello@ternoak.com directly.');
      setStatus('error');
    }
  };

  const handleSendToTeam = async () => {
    if (!morganAnalysis) return;
    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formValues, morganAnalysis }),
      });
      if (!res.ok) throw new Error('Send failed');
      setStatus('success');
      formRef.current?.reset();
      setFormValues({ name: '', email: '', company: '', service: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const resetAll = () => {
    setStatus('idle');
    setMorganAnalysis(null);
    setFormValues({ name: '', email: '', company: '', service: '', message: '' });
    formRef.current?.reset();
  };

  const inChat = status === 'loading' || status === 'morgan' || status === 'sending';

  return (
    <Box component="section" id="contact" sx={{ px: { xs: 2, md: '5vw' }, py: { xs: 9, md: 14 }, background: 'var(--to-bg)' }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.86fr 1.14fr' }, gap: { xs: 5, md: 9 } }}>
        <Box>
          <SectionLabel>Get in touch</SectionLabel>
          <Typography variant="h2" sx={{ color: 'var(--to-ink)', fontSize: 'clamp(2.4rem, 5vw, 4.7rem)', lineHeight: 0.98, mb: 2.4 }}>
            Tell us what needs to work better.
          </Typography>
          <Typography sx={{ color: 'var(--to-text)', fontSize: '1.08rem', lineHeight: 1.75, maxWidth: 500, mb: 4 }}>
            A useful first conversation does not need a perfect brief. Bring the bottleneck, the idea, or the half-formed question and we will help make the next step clear.
          </Typography>
          <Box sx={{ display: 'grid', gap: 1.8 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.3 }}>
              <EmailOutlinedIcon sx={{ color: 'var(--to-accent)' }} />
              <Typography sx={{ color: 'var(--to-text)', fontSize: '1rem', fontWeight: 600 }}>{EMAIL}</Typography>
              <Tooltip title={copied ? 'Copied!' : 'Copy email'} placement="top">
                <IconButton
                  onClick={copyEmail}
                  size="small"
                  aria-label="Copy email address"
                  sx={{ color: copied ? '#1f9277' : 'var(--to-muted)', p: 0.4, '&:hover': { color: 'var(--to-ink)' } }}
                >
                  {copied ? <CheckCircleRoundedIcon sx={{ fontSize: 16 }} /> : <ContentCopyRoundedIcon sx={{ fontSize: 16 }} />}
                </IconButton>
              </Tooltip>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.3 }}>
              <LocationOnOutlinedIcon sx={{ color: 'var(--to-accent)' }} />
              <Typography sx={{ color: 'var(--to-text)', fontSize: '1rem', fontWeight: 600 }}>Waterloo, Ontario | Remote worldwide</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.3 }}>
              <AccessTimeRoundedIcon sx={{ color: '#1f9277' }} />
              <Typography sx={{ color: 'var(--to-text)', fontSize: '1rem', fontWeight: 600 }}>A first response within 24 hours</Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ borderRadius: '22px', background: 'var(--to-paper)', border: '1px solid var(--to-line)', boxShadow: '0 20px 48px var(--to-shadow)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>

          {/* Success */}
          {status === 'success' && (
            <Box sx={{ display: 'grid', placeItems: 'center', textAlign: 'center', minHeight: 360, px: 4, py: 5 }}>
              <Box>
                <CheckCircleRoundedIcon sx={{ fontSize: 58, color: '#1f9277', display: 'block', mx: 'auto', mb: 2 }} />
                <Typography variant="h4" sx={{ color: 'var(--to-ink)', mb: 1 }}>{"We've got your brief."}</Typography>
                <Typography sx={{ color: 'var(--to-text)', lineHeight: 1.7, mb: 2 }}>
                  Our team will be in touch within 24 hours. Check your inbox — Morgan sent you a summary too.
                </Typography>
                <Button onClick={resetAll} sx={{ color: 'var(--to-accent)' }}>Send another message</Button>
              </Box>
            </Box>
          )}

          {/* Chat view — loading + morgan + sending */}
          {inChat && (
            <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              {/* Chat header */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.4, px: 3, py: 2, borderBottom: '1px solid var(--to-line)' }}>
                <MorganAvatar />
                <Box>
                  <Typography sx={{ color: 'var(--to-ink)', fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.2 }}>Morgan</Typography>
                  <Typography sx={{ color: 'var(--to-muted)', fontSize: '0.78rem' }}>TernOak AI Advisor</Typography>
                </Box>
                <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 0.7 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: '#1f9277' }} />
                  <Typography sx={{ color: 'var(--to-muted)', fontSize: '0.78rem' }}>Online</Typography>
                </Box>
              </Box>

              {/* Messages */}
              <Box sx={{ flex: 1, px: 2.5, py: 2.5, display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>

                {/* User bubble */}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <Box sx={{
                    maxWidth: '82%', px: 2, py: 1.5, borderRadius: '16px 16px 4px 16px',
                    background: 'var(--to-action)', color: '#fff',
                  }}>
                    <Typography sx={{ fontSize: '0.88rem', fontWeight: 600, mb: 0.4, opacity: 0.85 }}>
                      {formValues.name}{formValues.company ? ` · ${formValues.company}` : ''}
                    </Typography>
                    <Typography sx={{ fontSize: '0.93rem', lineHeight: 1.6 }}>
                      {formValues.message}
                    </Typography>
                    {formValues.service && (
                      <Typography sx={{ fontSize: '0.78rem', mt: 0.8, opacity: 0.75 }}>{formValues.service}</Typography>
                    )}
                  </Box>
                </Box>

                {/* Morgan typing or response */}
                <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1 }}>
                  <MorganAvatar />
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, maxWidth: '82%' }}>
                    {status === 'loading' ? (
                      <Box sx={{ px: 2, py: 1.5, borderRadius: '16px 16px 16px 4px', background: 'var(--to-section-alt, rgba(0,0,0,0.04))', border: '1px solid var(--to-line)' }}>
                        <TypingDots />
                      </Box>
                    ) : morganAnalysis && (
                      <>
                        <Box sx={{ px: 2, py: 1.5, borderRadius: '16px 16px 16px 4px', background: 'var(--to-section-alt, rgba(0,0,0,0.04))', border: '1px solid var(--to-line)' }}>
                          <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.07em', color: 'var(--to-muted)', textTransform: 'uppercase', mb: 0.5 }}>
                            The challenge
                          </Typography>
                          <Typography sx={{ color: 'var(--to-text)', lineHeight: 1.65, fontSize: '0.93rem' }}>
                            {morganAnalysis.problem}
                          </Typography>
                        </Box>
                        <Box sx={{ px: 2, py: 1.5, borderRadius: '16px 16px 16px 4px', background: 'var(--to-section-alt, rgba(0,0,0,0.04))', border: '1px solid var(--to-line)' }}>
                          <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.07em', color: 'var(--to-muted)', textTransform: 'uppercase', mb: 0.5 }}>
                            A path forward
                          </Typography>
                          <Typography sx={{ color: 'var(--to-text)', lineHeight: 1.65, fontSize: '0.93rem' }}>
                            {morganAnalysis.solution}
                          </Typography>
                        </Box>
                        <Box sx={{ px: 2, py: 1.2, borderRadius: '16px 16px 16px 4px', background: 'rgba(31,146,119,0.08)', border: '1px solid rgba(31,146,119,0.2)' }}>
                          <Typography sx={{ color: '#1f9277', fontStyle: 'italic', fontSize: '0.91rem', lineHeight: 1.6 }}>
                            {morganAnalysis.encouragement}
                          </Typography>
                        </Box>
                      </>
                    )}
                  </Box>
                </Box>
              </Box>

              {/* Action footer */}
              {(status === 'morgan' || status === 'sending') && (
                <Box sx={{ px: 2.5, py: 2, borderTop: '1px solid var(--to-line)', display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={status === 'sending' ? undefined : <ArrowForwardRoundedIcon />}
                    disabled={status === 'sending'}
                    onClick={handleSendToTeam}
                    sx={{ flex: 1, color: '#ffffff', background: 'var(--to-action)', '&:hover': { background: 'var(--to-action-hover)' } }}
                  >
                    {status === 'sending' ? <CircularProgress size={20} sx={{ color: '#ffffff' }} /> : 'Send to our team'}
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    startIcon={<EditRoundedIcon />}
                    onClick={() => setStatus('idle')}
                    sx={{ flex: 1, borderColor: 'var(--to-line)', color: 'var(--to-text)', '&:hover': { borderColor: 'var(--to-ink)', color: 'var(--to-ink)' } }}
                  >
                    Edit my brief
                  </Button>
                </Box>
              )}
            </Box>
          )}

          {/* Form */}
          {(status === 'idle' || status === 'error') && (
            <Box component="form" ref={formRef} onSubmit={handleMorganCheck} sx={{ display: 'grid', gap: 1.6, p: { xs: 2.5, sm: 3.5 } }}>
              <Typography variant="h5" sx={{ color: 'var(--to-ink)', mb: 0.4 }}>Start the conversation</Typography>
              <Typography sx={{ color: 'var(--to-muted)', fontSize: '0.98rem', lineHeight: 1.6, mb: 1 }}>A few details are enough to get started.</Typography>
              {status === 'error' && (
                <Alert severity="error" onClose={() => { setStatus('idle'); setErrorMessage(''); }}>{errorMessage}</Alert>
              )}
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.6 }}>
                <TextField label="Name" name="name" required fullWidth defaultValue={formValues.name} />
                <TextField label="Email" name="email" type="email" required fullWidth defaultValue={formValues.email} />
              </Box>
              <TextField label="Company or project" name="company" fullWidth defaultValue={formValues.company} />
              <TextField select label="What can we help with?" name="service" defaultValue={formValues.service || ''} fullWidth>
                {serviceOptions.map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}
              </TextField>
              <TextField label="Tell us a little about the problem" name="message" multiline rows={4} required fullWidth defaultValue={formValues.message} />
              <Button
                type="submit"
                variant="contained"
                size="large"
                endIcon={<AutoAwesomeRoundedIcon />}
                sx={{ mt: 0.5, color: '#ffffff', background: 'var(--to-action)', '&:hover': { background: 'var(--to-action-hover)' } }}
              >
                Check with Morgan
              </Button>
            </Box>
          )}

        </Box>
      </Box>
    </Box>
  );
}
