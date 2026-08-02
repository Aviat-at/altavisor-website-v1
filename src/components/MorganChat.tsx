'use client';
import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';

type Step = 'intro' | 'chatting' | 'done' | 'blocked';

interface Message {
  role: 'user' | 'morgan';
  content: string;
}

function MorganAvatar() {
  return (
    <Box sx={{
      width: 32, height: 32, borderRadius: '50%',
      background: 'linear-gradient(135deg,#1f9277,#5147d9)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    }}>
      <AutoAwesomeRoundedIcon sx={{ fontSize: 15, color: '#fff' }} />
    </Box>
  );
}

function TypingDots() {
  return (
    <Box sx={{
      display: 'flex', gap: '5px', alignItems: 'center', px: 0.5,
      '@keyframes blink': { '0%,80%,100%': { opacity: 0.2 }, '40%': { opacity: 1 } },
    }}>
      {[0, 0.18, 0.36].map((delay) => (
        <Box key={delay} component="span" sx={{
          width: 7, height: 7, borderRadius: '50%', background: 'var(--av-muted)',
          display: 'inline-block', animation: 'blink 1.2s infinite ease-in-out',
          animationDelay: `${delay}s`,
        }} />
      ))}
    </Box>
  );
}

export default function MorganChat({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<Step>('intro');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, loading]);

  const sendMessage = async (userText: string, currentMessages: Message[]) => {
    setLoading(true);
    setError(null);
    const updated = [...currentMessages, { role: 'user' as const, content: userText }];
    setMessages(updated);

    const claudeMessages = updated.map((m) => ({
      role: m.role === 'morgan' ? 'assistant' : 'user',
      content: m.content,
    }));

    try {
      const res = await fetch('/api/morgan/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, messages: claudeMessages }),
      });

      if (!res.ok) {
        setError(
          res.status === 429
            ? 'That was a lot of messages at once — give it a moment and try again.'
            : 'Morgan could not respond just now. Please try again.',
        );
        setLoading(false);
        return;
      }

      const data = await res.json();
      const finalMessages = [...updated, { role: 'morgan' as const, content: data.reply }];
      setMessages(finalMessages);

      if (data.blocked) {
        setStep('blocked');
      } else if (data.done) {
        setStep('done');
        // Fire-and-forget team notification
        const transcript = finalMessages
          .map((m) => `${m.role === 'user' ? name : 'Morgan'}: ${m.content}`)
          .join('\n\n');
        fetch('/api/morgan/notify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, transcript }),
        }).catch(() => {});
      }
    } catch {
      setError('Connection problem. Please check your network and try again.');
    }

    setLoading(false);
  };

  const handleIntroSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const n = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
    const em = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    if (!n || !em) return;
    setName(n);
    setEmail(em);

    const greeting = `Hi ${n}! I'm Morgan, Altavisor's ERP advisor. Tell me how work moves through your business today, and where the biggest operational bottleneck appears.`;
    const initialMessages: Message[] = [{ role: 'morgan', content: greeting }];
    setMessages(initialMessages);
    setStep('chatting');
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput('');
    sendMessage(text, messages);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const panelSx = {
    position: 'relative',
    height: { xs: 480, md: 545 },
    borderRadius: { xs: '30px', md: '42px' },
    overflow: 'hidden',
    background: 'var(--av-paper)',
    border: '1px solid rgba(81,71,217,0.12)',
    boxShadow: '0 24px 60px var(--av-shadow)',
    display: 'flex',
    flexDirection: 'column',
  };

  return (
    <Box sx={panelSx}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.4, px: 3, py: 2, borderBottom: '1px solid var(--av-line)', flexShrink: 0 }}>
        <MorganAvatar />
        <Box>
          <Typography sx={{ color: 'var(--av-ink)', fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.2 }}>Morgan</Typography>
          <Typography sx={{ color: 'var(--av-muted)', fontSize: '0.78rem' }}>Altavisor AI Advisor</Typography>
        </Box>
        <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7 }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: step === 'done' ? '#f6b735' : '#1f9277' }} />
            <Typography sx={{ color: 'var(--av-muted)', fontSize: '0.78rem' }}>{step === 'done' ? 'Handed off' : 'Online'}</Typography>
          </Box>
          <IconButton size="small" onClick={onClose} aria-label="Close Morgan chat" sx={{ color: 'var(--av-muted)', '&:hover': { color: 'var(--av-ink)' } }}>
            <CloseRoundedIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>
      </Box>

      {/* Intro */}
      {step === 'intro' && (
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', px: { xs: 2.5, sm: 3.5 }, py: 3 }}>
          <Box sx={{ mb: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1 }}>
              <MorganAvatar />
              <Box sx={{ px: 2, py: 1.5, borderRadius: '16px 16px 16px 4px', background: 'var(--av-section-alt, rgba(0,0,0,0.04))', border: '1px solid var(--av-line)', maxWidth: '88%' }}>
                <Typography sx={{ color: 'var(--av-text)', fontSize: '0.93rem', lineHeight: 1.6 }}>
                  Hi! I{"'"}m Morgan, Altavisor{"'"}s ERP advisor. I{"'"}ll learn how your operation works, then suggest relevant ERP functions and clearly label anything still on the roadmap.
                </Typography>
              </Box>
            </Box>
          </Box>
          <Box component="form" onSubmit={handleIntroSubmit} sx={{ display: 'grid', gap: 1.4 }}>
            <TextField label="Your name" name="name" required fullWidth size="small" autoFocus />
            <TextField label="Work email" name="email" type="email" required fullWidth size="small" />
            <Button type="submit" variant="contained" endIcon={<ArrowForwardRoundedIcon />}
              sx={{ mt: 0.5, color: '#fff', background: 'var(--av-action)', '&:hover': { background: 'var(--av-action-hover)' } }}>
              Start chatting
            </Button>
          </Box>
        </Box>
      )}

      {/* Chat (chatting + done both show the history) */}
      {(step === 'chatting' || step === 'done') && (
        <>
          <Box sx={{ flex: 1, px: 2.5, py: 2.5, display: 'flex', flexDirection: 'column', gap: 1.8, overflowY: 'auto' }}>
            {messages.map((msg, i) => (
              <Box key={i} sx={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start', alignItems: 'flex-end', gap: 1 }}>
                {msg.role === 'morgan' && <MorganAvatar />}
                <Box sx={{
                  maxWidth: '82%', px: 2, py: 1.5,
                  borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  background: msg.role === 'user' ? 'var(--av-action)' : 'var(--av-section-alt, rgba(0,0,0,0.04))',
                  border: msg.role === 'user' ? 'none' : '1px solid var(--av-line)',
                }}>
                  <Typography sx={{ color: msg.role === 'user' ? '#fff' : 'var(--av-text)', fontSize: '0.93rem', lineHeight: 1.6 }}>
                    {msg.content}
                  </Typography>
                </Box>
              </Box>
            ))}

            {loading && (
              <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1 }}>
                <MorganAvatar />
                <Box sx={{ px: 2, py: 1.5, borderRadius: '16px 16px 16px 4px', background: 'var(--av-section-alt, rgba(0,0,0,0.04))', border: '1px solid var(--av-line)' }}>
                  <TypingDots />
                </Box>
              </Box>
            )}

            {step === 'done' && !loading && (
              <Box sx={{ mt: 0.5, px: 2, py: 1.5, borderRadius: '14px', background: 'rgba(31,146,119,0.08)', border: '1px solid rgba(31,146,119,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1.5, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                  <CheckCircleRoundedIcon sx={{ color: '#1f9277', fontSize: 18 }} />
                  <Typography sx={{ color: '#1f9277', fontSize: '0.88rem', fontWeight: 600 }}>
                    {"You're all set — our team will reach out to you shortly."}
                  </Typography>
                </Box>
                <Button size="small" onClick={onClose} sx={{ color: '#1f9277', fontSize: '0.82rem', fontWeight: 700 }}>
                  Close
                </Button>
              </Box>
            )}

            <div ref={messagesEndRef} />
          </Box>

          {step === 'chatting' && (
            <Box sx={{ px: 2.5, py: 2, borderTop: '1px solid var(--av-line)', flexShrink: 0 }}>
              {error && (
                <Typography role="alert" sx={{ color: '#ef5b42', fontSize: '0.82rem', lineHeight: 1.5, mb: 1.2 }}>
                  {error}
                </Typography>
              )}
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your message…"
                  fullWidth
                  size="small"
                  multiline
                  maxRows={3}
                  disabled={loading}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                />
                <IconButton
                  onClick={handleSend}
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  sx={{
                    alignSelf: 'flex-end', background: 'var(--av-action)', color: '#fff',
                    borderRadius: '12px', width: 40, height: 40,
                    '&:hover': { background: 'var(--av-action-hover)' },
                    '&:disabled': { background: 'var(--av-line)', color: 'var(--av-muted)' },
                  }}
                >
                  {loading ? <CircularProgress size={16} sx={{ color: '#fff' }} /> : <SendRoundedIcon sx={{ fontSize: 18 }} />}
                </IconButton>
              </Box>
            </Box>
          )}
        </>
      )}

      {/* Blocked */}
      {step === 'blocked' && (
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', px: 3, py: 4, textAlign: 'center' }}>
          <Box sx={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(239,91,66,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
            <LockRoundedIcon sx={{ color: '#ef5b42', fontSize: 26 }} />
          </Box>
          <Typography variant="h6" sx={{ color: 'var(--av-ink)', mb: 1 }}>This channel is for professional use only</Typography>
          <Typography sx={{ color: 'var(--av-text)', fontSize: '0.95rem', lineHeight: 1.65, maxWidth: 340 }}>
            Morgan is here to help businesses and startups with software, AI, and infrastructure challenges.
          </Typography>
        </Box>
      )}
    </Box>
  );
}
