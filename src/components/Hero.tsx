'use client';
import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import CloudDoneRoundedIcon from '@mui/icons-material/CloudDoneRounded';
import DataObjectRoundedIcon from '@mui/icons-material/DataObjectRounded';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import ArticleRoundedIcon from '@mui/icons-material/ArticleRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import HubRoundedIcon from '@mui/icons-material/HubRounded';
import TimelineRoundedIcon from '@mui/icons-material/TimelineRounded';
import SectionLabel from './SectionLabel';
import MorganChat from './MorganChat';

const promises = ['Custom-built', 'Full lifecycle', 'Production-ready'];

// ─── Shared panel dimensions ──────────────────────────────────────────────────
const PANEL_SX = {
  position: 'relative' as const,
  minHeight: { xs: 400, md: 545 },
  borderRadius: { xs: '30px', md: '42px' },
  overflow: 'hidden',
};

// ─── Delivery animation ───────────────────────────────────────────────────────
function DeliveryVisual() {
  const nodes = [
    { label: 'Product', sub: 'Design',   top: '10%', left: '8%',   color: 'var(--to-accent)' },
    { label: 'AI',      sub: 'Systems',  top: '12%', right: '8%',  color: 'var(--to-accent)' },
    { label: 'Cloud',   sub: 'Delivery', bottom: '9%',  left: '12%',  color: '#1f9277' },
    { label: 'Quality', sub: 'Review',   bottom: '10%', right: '10%', color: '#ef9f28' },
  ];
  return (
    <Box sx={{ ...PANEL_SX, background: 'var(--to-visual)', border: '1px solid rgba(81,71,217,0.12)' }}>
      <Box sx={{
        position: 'absolute', inset: '8%', borderRadius: '50%',
        border: '1px dashed rgba(81,71,217,0.22)',
        animation: 'spin 34s linear infinite',
        '@keyframes spin': { to: { transform: 'rotate(360deg)' } },
      }} />
      <Box sx={{ position: 'absolute', inset: '20%', borderRadius: '50%', border: '1px solid rgba(81,71,217,0.14)' }} />
      <Box sx={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: { xs: 190, md: 230 }, p: 2.5,
        borderRadius: '24px', background: 'var(--to-paper)',
        boxShadow: '0 24px 60px var(--to-shadow)',
        border: '1px solid rgba(81,71,217,0.12)',
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Box sx={{ width: 32, height: 32, display: 'grid', placeItems: 'center', borderRadius: '10px', background: '#18231f', color: '#fff' }}>
            <HubRoundedIcon sx={{ fontSize: 18 }} />
          </Box>
          <Box>
            <Typography sx={{ color: 'var(--to-ink)', fontWeight: 700, fontSize: '0.94rem' }}>Delivery system</Typography>
            <Typography sx={{ color: 'var(--to-muted)', fontSize: '0.78rem' }}>One team, end to end</Typography>
          </Box>
        </Box>
        {['Discover the problem', 'Build the right system', 'Ship with confidence'].map((item, i) => (
          <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 0.7 }}>
            <Box sx={{ width: 18, height: 18, display: 'grid', placeItems: 'center', borderRadius: '50%', background: i === 2 ? '#e8f6ef' : 'var(--to-soft)' }}>
              <CheckCircleRoundedIcon sx={{ color: i === 2 ? '#1f9277' : 'var(--to-accent)', fontSize: 14 }} />
            </Box>
            <Typography sx={{ color: 'var(--to-text)', fontSize: '0.8rem', fontWeight: 600 }}>{item}</Typography>
          </Box>
        ))}
      </Box>
      {nodes.map((n) => (
        <Box key={n.label} sx={{
          position: 'absolute', top: n.top, bottom: n.bottom, left: n.left, right: n.right,
          width: { xs: 104, md: 122 }, p: 1.5, borderRadius: '18px',
          background: 'var(--to-paper)', border: '1px solid rgba(81,71,217,0.1)',
          boxShadow: '0 14px 34px rgba(54,48,139,0.1)',
          animation: 'drift 5s ease-in-out infinite alternate',
          '@keyframes drift': { to: { transform: 'translateY(-9px)' } },
        }}>
          <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: n.color, mb: 1 }} />
          <Typography sx={{ color: 'var(--to-ink)', fontSize: '0.84rem', fontWeight: 700 }}>{n.label}</Typography>
          <Typography sx={{ color: 'var(--to-muted)', fontSize: '0.76rem' }}>{n.sub}</Typography>
        </Box>
      ))}
      <Box sx={{
        position: 'absolute', left: '7%', bottom: '35%',
        display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 0.7,
        px: 1.2, py: 0.8, borderRadius: 999, background: '#18231f', color: '#fff',
      }}>
        <AutoAwesomeRoundedIcon sx={{ color: '#f6b735', fontSize: 14 }} />
        <Typography sx={{ fontSize: '0.74rem', fontWeight: 700 }}>AI where it earns its place</Typography>
      </Box>
    </Box>
  );
}

// ─── Morgan animation ─────────────────────────────────────────────────────────
const MORGAN_NODES = [
  { icon: ArticleRoundedIcon,     color: 'var(--to-accent)', label: 'Brief',    sub: 'Analysis', top: '9%',   left: '7%',   delay: '0s'   },
  { icon: TimelineRoundedIcon,    color: '#1f9277', label: 'Solution', sub: 'Path',     top: '11%',  right: '7%',  delay: '1.2s' },
  { icon: AccountTreeRoundedIcon, color: '#ef9f28', label: 'Problem',  sub: 'Mapping',  bottom: '9%',left: '9%',   delay: '0.6s' },
  { icon: GroupsRoundedIcon,      color: 'var(--to-accent)', label: 'Expert',   sub: 'Match',    bottom: '9%',right: '8%',  delay: '1.8s' },
];

function MorganVisual({ onChatOpen }: { onChatOpen: () => void }) {
  return (
    <Box
      role="button"
      tabIndex={0}
      onClick={onChatOpen}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChatOpen(); } }}
      aria-label="Chat with Morgan"
      sx={{
        ...PANEL_SX,
        background: 'var(--to-visual)',
        border: '1px solid rgba(31,146,119,0.22)',
        cursor: 'pointer',
        transition: 'border-color 0.3s',
        '&:hover': { borderColor: 'rgba(31,146,119,0.55)' },
      }}
    >
      {/* Spinning ring — teal */}
      <Box sx={{
        position: 'absolute', inset: '8%', borderRadius: '50%',
        border: '1px dashed rgba(31,146,119,0.28)',
        animation: 'mSpin 30s linear infinite',
        '@keyframes mSpin': { to: { transform: 'rotate(-360deg)' } },
      }} />
      <Box sx={{ position: 'absolute', inset: '21%', borderRadius: '50%', border: '1px solid rgba(31,146,119,0.13)' }} />

      {/* Pulsing rings */}
      {[{ s: 200, d: '0s' }, { s: 150, d: '0.85s' }, { s: 106, d: '1.7s' }].map((r, i) => (
        <Box key={i} sx={{
          position: 'absolute', top: '50%', left: '50%',
          width: r.s, height: r.s, mt: `-${r.s / 2}px`, ml: `-${r.s / 2}px`,
          borderRadius: '50%', border: '1.5px solid rgba(31,146,119,0.22)',
          animation: 'mPulse 2.6s ease-out infinite', animationDelay: r.d,
          '@keyframes mPulse': { '0%': { transform: 'scale(0.8)', opacity: 0.6 }, '100%': { transform: 'scale(1.55)', opacity: 0 } },
        }} />
      ))}

      {/* Connection lines */}
      <Box component="svg" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'visible' }}>
        {[
          { x2: '17%', y2: '18%', stroke: 'rgba(81,71,217,0.18)',  dur: '1.6s' },
          { x2: '83%', y2: '18%', stroke: 'rgba(31,146,119,0.18)', dur: '2s'   },
          { x2: '17%', y2: '82%', stroke: 'rgba(239,159,40,0.18)', dur: '1.8s' },
          { x2: '83%', y2: '82%', stroke: 'rgba(184,79,45,0.16)',  dur: '1.4s' },
        ].map((l, i) => (
          <line key={i} x1="50%" y1="50%" x2={l.x2} y2={l.y2}
            stroke={l.stroke} strokeWidth="1.5" strokeDasharray="5 5">
            <animate attributeName="stroke-dashoffset" from="0" to="-20" dur={l.dur} repeatCount="indefinite" />
          </line>
        ))}
      </Box>

      {/* Center orb + name card */}
      <Box sx={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.2,
        pointerEvents: 'none',
      }}>
        <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Box sx={{
            position: 'absolute', width: 96, height: 96, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(31,146,119,0.2) 0%, transparent 70%)',
            animation: 'mGlow 3s ease-in-out infinite alternate',
            '@keyframes mGlow': { from: { transform: 'scale(0.9)', opacity: 0.6 }, to: { transform: 'scale(1.3)', opacity: 1 } },
          }} />
          <Box sx={{
            width: 72, height: 72, borderRadius: '50%',
            background: 'linear-gradient(135deg,#B84F2D,#28171D)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 32px rgba(31,146,119,0.4)',
            animation: 'mBreathe 3.2s ease-in-out infinite alternate',
            '@keyframes mBreathe': {
              from: { transform: 'scale(1)',    boxShadow: '0 8px 32px rgba(31,146,119,0.4)' },
              to:   { transform: 'scale(1.08)', boxShadow: '0 14px 44px rgba(31,146,119,0.6)' },
            },
          }}>
            <AutoAwesomeRoundedIcon sx={{ fontSize: 30, color: '#fff' }} />
          </Box>
        </Box>
        <Box sx={{
          px: 2, py: 1, borderRadius: '14px', textAlign: 'center',
          background: 'var(--to-paper)', border: '1px solid rgba(81,71,217,0.12)',
          boxShadow: '0 8px 24px var(--to-shadow)',
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.7, mb: 0.1 }}>
            <Typography sx={{ color: 'var(--to-ink)', fontWeight: 800, fontSize: '1rem' }}>Morgan</Typography>
            <Box sx={{
              width: 7, height: 7, borderRadius: '50%', background: '#1f9277',
              animation: 'onPulse 2s ease-in-out infinite',
              '@keyframes onPulse': { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.3 } },
            }} />
          </Box>
          <Typography sx={{ color: 'var(--to-muted)', fontSize: '0.74rem' }}>AI Advisor · TernOak</Typography>
        </Box>
      </Box>

      {/* Floating nodes */}
      {MORGAN_NODES.map((n) => (
        <Box key={n.label} sx={{
          position: 'absolute', top: n.top, bottom: n.bottom, left: n.left, right: n.right,
          width: { xs: 104, md: 118 }, p: 1.5, borderRadius: '18px',
          background: 'var(--to-paper)', border: '1px solid rgba(81,71,217,0.1)',
          boxShadow: '0 14px 34px rgba(54,48,139,0.1)',
          animation: 'nodeDrift 5s ease-in-out infinite alternate', animationDelay: n.delay,
          '@keyframes nodeDrift': { to: { transform: 'translateY(-10px)' } },
        }}>
          <Box sx={{ mb: 0.8 }}><n.icon sx={{ fontSize: 17, color: n.color }} /></Box>
          <Typography sx={{ color: 'var(--to-ink)', fontSize: '0.83rem', fontWeight: 700 }}>{n.label}</Typography>
          <Typography sx={{ color: 'var(--to-muted)', fontSize: '0.75rem' }}>{n.sub}</Typography>
        </Box>
      ))}

      {/* CTA badge */}
      <Box sx={{
        position: 'absolute', right: '7%', bottom: '34%',
        display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 0.7,
        px: 1.4, py: 0.85, borderRadius: 999,
        background: 'linear-gradient(135deg,#B84F2D,#28171D)',
        boxShadow: '0 4px 16px rgba(31,146,119,0.35)', color: '#fff',
      }}>
        <AutoAwesomeRoundedIcon sx={{ color: '#f6b735', fontSize: 13 }} />
        <Typography sx={{ fontSize: '0.73rem', fontWeight: 700 }}>Chat with Morgan</Typography>
      </Box>
    </Box>
  );
}

// ─── Chat preview animation (3rd slide) ──────────────────────────────────────
const CHAT_MSGS = [
  { role: 'morgan', text: "Hi! I'm Morgan — what challenge is your team facing?",          delay: '0.4s' },
  { role: 'user',   text: "We need to automate our client onboarding process.",             delay: '1.9s' },
  { role: 'morgan', text: "Got it. Where does your current process break down most?",       delay: '3.4s' },
  { role: 'user',   text: "The manual email follow-ups. They take days.",                   delay: '4.9s' },
  { role: 'morgan', text: "Perfect — I'll connect you with the right expert right away.",   delay: '6.2s' },
];

function ChatVisual({ onChatOpen }: { onChatOpen: () => void }) {
  return (
    <Box
      role="button"
      tabIndex={0}
      onClick={onChatOpen}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onChatOpen(); } }}
      aria-label="Start chatting with Morgan"
      sx={{
        ...PANEL_SX,
        background: 'var(--to-paper)',
        border: '1px solid rgba(81,71,217,0.12)',
        boxShadow: '0 24px 60px var(--to-shadow)',
        display: 'flex', flexDirection: 'column',
        cursor: 'pointer',
        transition: 'border-color 0.3s',
        '&:hover': { borderColor: 'rgba(31,146,119,0.45)' },
        '@keyframes msgIn': {
          from: { opacity: 0, transform: 'translateY(10px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
      }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.4, px: 3, py: 2, borderBottom: '1px solid var(--to-line)', flexShrink: 0 }}>
        <Box sx={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, background: 'linear-gradient(135deg,#B84F2D,#28171D)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AutoAwesomeRoundedIcon sx={{ fontSize: 15, color: '#fff' }} />
        </Box>
        <Box>
          <Typography sx={{ color: 'var(--to-ink)', fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.2 }}>Morgan</Typography>
          <Typography sx={{ color: 'var(--to-muted)', fontSize: '0.78rem' }}>TernOak AI Advisor</Typography>
        </Box>
        <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 0.7 }}>
          <Box sx={{
            width: 8, height: 8, borderRadius: '50%', background: '#1f9277',
            animation: 'onPulse 2s ease-in-out infinite',
            '@keyframes onPulse': { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.3 } },
          }} />
          <Typography sx={{ color: 'var(--to-muted)', fontSize: '0.78rem' }}>Online</Typography>
        </Box>
      </Box>

      {/* Messages */}
      <Box sx={{ flex: 1, px: 2.5, py: 2, display: 'flex', flexDirection: 'column', gap: 1.4, overflowY: 'hidden' }}>
        {CHAT_MSGS.map((msg, i) => (
          <Box key={i} sx={{
            display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
            alignItems: 'flex-end', gap: 1,
            opacity: 0,
            animation: 'msgIn 0.45s ease forwards',
            animationDelay: msg.delay,
          }}>
            {msg.role === 'morgan' && (
              <Box sx={{ width: 28, height: 28, borderRadius: '50%', flexShrink: 0, background: 'linear-gradient(135deg,#B84F2D,#28171D)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AutoAwesomeRoundedIcon sx={{ fontSize: 13, color: '#fff' }} />
              </Box>
            )}
            <Box sx={{
              maxWidth: '78%', px: 1.8, py: 1.2,
              borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
              background: msg.role === 'user' ? 'var(--to-action)' : 'var(--to-section-alt, rgba(0,0,0,0.04))',
              border: msg.role === 'user' ? 'none' : '1px solid var(--to-line)',
            }}>
              <Typography sx={{ color: msg.role === 'user' ? '#fff' : 'var(--to-text)', fontSize: '0.86rem', lineHeight: 1.55 }}>
                {msg.text}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>

      {/* Input bar */}
      <Box sx={{ flexShrink: 0, borderTop: '1px solid var(--to-line)', px: 2.5, py: 1.8, display: 'flex', alignItems: 'center', gap: 1.2 }}>
        <Box sx={{
          flex: 1, px: 1.8, py: 1.1, borderRadius: '12px',
          border: '1px solid var(--to-line)', background: 'var(--to-bg)',
          display: 'flex', alignItems: 'center',
        }}>
          <Typography sx={{ color: 'var(--to-muted)', fontSize: '0.86rem' }}>Type your message…</Typography>
          <Box sx={{
            width: 1.5, height: '1.1em', background: '#1f9277', ml: 0.3, borderRadius: 1,
            animation: 'cursorBlink 1.1s step-end infinite',
            '@keyframes cursorBlink': { '0%,100%': { opacity: 1 }, '50%': { opacity: 0 } },
          }} />
        </Box>
        <Box sx={{
          width: 36, height: 36, borderRadius: '10px', flexShrink: 0,
          background: 'linear-gradient(135deg,#B84F2D,#28171D)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <ArrowForwardRoundedIcon sx={{ fontSize: 17, color: '#fff' }} />
        </Box>
      </Box>
    </Box>
  );
}

// ─── Crossfade slideshow panel ────────────────────────────────────────────────
// Double-buffer: two layers always mounted. We swap opacity with CSS transition
// after a double-rAF so there is never a flash between keyframe fire and paint.
type SlideshowPhase = 'delivery' | 'morgan' | 'chat-preview';
const FADE = '1800ms ease-in-out';

function renderSlide(p: SlideshowPhase, onChatOpen: () => void, chatKey: number) {
  if (p === 'morgan')       return <MorganVisual onChatOpen={onChatOpen} />;
  if (p === 'chat-preview') return <ChatVisual key={chatKey} onChatOpen={onChatOpen} />;
  return <DeliveryVisual />;
}

function SlideshowPanel({ phase, onChatOpen }: { phase: SlideshowPhase; onChatOpen: () => void }) {
  const [front, setFront]             = useState<SlideshowPhase>(phase);
  const [back, setBack]               = useState<SlideshowPhase>(phase);
  const [backVisible, setBackVisible] = useState(false);
  // Increments each time chat-preview becomes the incoming slide so its
  // message animations replay from scratch (remount in the invisible layer = no flash)
  const [chatKey, setChatKey]         = useState(0);

  const currentPhase = backVisible ? back : front;

  useEffect(() => {
    if (phase === currentPhase) return;

    if (!backVisible) {
      if (phase === 'chat-preview') setChatKey(k => k + 1);
      setBack(phase);
      requestAnimationFrame(() => requestAnimationFrame(() => setBackVisible(true)));
    } else {
      if (phase === 'chat-preview') setChatKey(k => k + 1);
      setFront(phase);
      requestAnimationFrame(() => requestAnimationFrame(() => setBackVisible(false)));
    }
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Box sx={{ position: 'relative', minHeight: { xs: 400, md: 545 } }}>
      <Box sx={{
        position: backVisible ? 'absolute' : 'relative',
        ...(backVisible ? { inset: 0 } : {}),
        opacity: backVisible ? 0 : 1,
        transition: `opacity ${FADE}`,
        zIndex: backVisible ? 1 : 2,
        pointerEvents: backVisible ? 'none' : 'auto',
      }}>
        {renderSlide(front, onChatOpen, chatKey)}
      </Box>
      <Box sx={{
        position: backVisible ? 'relative' : 'absolute',
        ...(!backVisible ? { inset: 0 } : {}),
        opacity: backVisible ? 1 : 0,
        transition: `opacity ${FADE}`,
        zIndex: backVisible ? 2 : 1,
        pointerEvents: backVisible ? 'auto' : 'none',
      }}>
        {renderSlide(back, onChatOpen, chatKey)}
      </Box>
    </Box>
  );
}

// ─── Slideshow timing ─────────────────────────────────────────────────────────
const CYCLE: SlideshowPhase[] = ['morgan', 'chat-preview', 'delivery'];
const DURATIONS: Record<SlideshowPhase, number> = {
  morgan:         8000,
  delivery:       7000,
  'chat-preview': 9000, // longer so all messages have time to appear
};

type HeroView = SlideshowPhase | 'chat';

export default function Hero() {
  const [view, setView]               = useState<HeroView>('morgan');
  const [showChat, setShowChat]       = useState(false);
  const [panelVisible, setPanelVisible] = useState(true);

  // Fade only when toggling visual ↔ chat
  useEffect(() => {
    const targetChat = view === 'chat';
    if (targetChat === showChat) return;
    setPanelVisible(false);
    const t = setTimeout(() => { setShowChat(targetChat); setPanelVisible(true); }, 420);
    return () => clearTimeout(t);
  }, [view, showChat]);

  // Auto-slideshow — steps through CYCLE while chat is closed
  useEffect(() => {
    if (view === 'chat') return;
    const dur = DURATIONS[view as SlideshowPhase] ?? 8000;
    const t = setTimeout(() => {
      setView(v => {
        if (v === 'chat') return v;
        const idx = CYCLE.indexOf(v as SlideshowPhase);
        return CYCLE[(idx + 1) % CYCLE.length];
      });
    }, dur);
    return () => clearTimeout(t);
  }, [view]);

  // DiscoveryCTA event
  useEffect(() => {
    const handler = () => setView('chat');
    window.addEventListener('open-morgan-chat', handler);
    return () => window.removeEventListener('open-morgan-chat', handler);
  }, []);

  const slideshowPhase: SlideshowPhase = view === 'chat' ? 'morgan' : view as SlideshowPhase;

  return (
    <Box component="section" id="hero" sx={{ px: { xs: 2, md: '5vw' }, pt: { xs: 13, md: 18 }, pb: { xs: 7, md: 11 }, background: 'var(--to-bg)', overflow: 'hidden' }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.03fr) minmax(430px, 0.97fr)' }, gap: { xs: 5, md: 7 }, alignItems: 'center' }}>
        <Box>
          <SectionLabel>Waterloo, Ontario | Remote worldwide</SectionLabel>
          <Typography variant="h1" sx={{ color: 'var(--to-ink)', fontSize: 'clamp(3rem, 7vw, 7rem)', lineHeight: 0.94, maxWidth: 820, mb: 3 }}>
            Software that moves the{' '}
            <Box component="span" sx={{ color: 'var(--to-accent)' }}>work</Box>{' '}
            forward.
          </Typography>
          <Typography sx={{ color: 'var(--to-text)', fontSize: { xs: '1.05rem', md: '1.18rem' }, lineHeight: 1.75, maxWidth: 680, mb: 3 }}>
            TernOak designs, builds, and deploys custom software for the problems off-the-shelf tools cannot solve. Web, mobile, AI, and infrastructure, handled by one senior team.
          </Typography>

          {/* Morgan callout */}
          <Box
            role="button" tabIndex={0}
            onClick={() => setView('chat')}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setView('chat'); } }}
            sx={{
              display: 'inline-flex', alignItems: 'flex-start', gap: 1.4,
              px: 2, py: 1.4, mb: 3, borderRadius: '14px',
              background: 'rgba(31,146,119,0.07)', border: '1px solid rgba(31,146,119,0.28)',
              textDecoration: 'none', cursor: 'pointer',
              transition: 'border-color 0.18s, background 0.18s',
              '&:hover': { background: 'rgba(31,146,119,0.13)', borderColor: 'rgba(31,146,119,0.5)' },
            }}
          >
            <Box sx={{ mt: '2px', width: 28, height: 28, borderRadius: '8px', flexShrink: 0, background: 'linear-gradient(135deg,#B84F2D,#28171D)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AutoAwesomeRoundedIcon sx={{ fontSize: 15, color: '#fff' }} />
            </Box>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 0.3 }}>
                <Typography sx={{ color: 'var(--to-ink)', fontWeight: 700, fontSize: '0.9rem', lineHeight: 1 }}>Meet Morgan</Typography>
                <Box sx={{ px: 0.8, py: '2px', borderRadius: '5px', background: '#1f9277', lineHeight: 1 }}>
                  <Typography sx={{ color: '#fff', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>New</Typography>
                </Box>
              </Box>
              <Typography sx={{ color: 'var(--to-text)', fontSize: '0.85rem', lineHeight: 1.5, maxWidth: 420 }}>
                Our AI advisor reviews your brief and maps a solution path before you ever talk to the team.
              </Typography>
            </Box>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 4 }}>
            <Button onClick={() => setView('chat')} variant="contained" endIcon={<ArrowForwardRoundedIcon />}
              sx={{ alignSelf: { xs: 'stretch', sm: 'flex-start' }, color: '#fff', background: '#B84F2D', '&:hover': { background: '#9C4024' } }}>
              Check with Morgan
            </Button>
            <Button href="#projects" variant="outlined"
              sx={{ alignSelf: { xs: 'stretch', sm: 'flex-start' }, color: 'var(--to-ink)', borderColor: 'var(--to-line-strong)', '&:hover': { borderColor: 'var(--to-ink)', background: 'var(--to-paper)' } }}>
              Explore our work
            </Button>
          </Stack>
          <Stack direction="row" gap={2.2} flexWrap="wrap">
            {promises.map((p) => (
              <Box key={p} sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}>
                <CheckCircleRoundedIcon sx={{ color: '#1f9277', fontSize: 17 }} />
                <Typography sx={{ color: 'var(--to-text)', fontSize: '0.9rem', fontWeight: 600 }}>{p}</Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        {/* Right panel */}
        <Box sx={{
          opacity: panelVisible ? 1 : 0,
          transform: panelVisible ? 'translateY(0)' : 'translateY(8px)',
          transition: 'opacity 0.42s ease, transform 0.42s ease',
        }}>
          {showChat
            ? <MorganChat onClose={() => setView('morgan')} />
            : <SlideshowPanel phase={slideshowPhase} onChatOpen={() => setView('chat')} />
          }
        </Box>
      </Box>

      <Box sx={{ mt: { xs: 5, md: 8 }, pt: 3, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: { xs: 2, md: 4 }, borderTop: '1px solid var(--to-line)' }}>
        <Typography sx={{ color: 'var(--to-ink)', fontSize: '0.86rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Built around your workflow
        </Typography>
        <Stack direction="row" spacing={{ xs: 2, md: 3 }} flexWrap="wrap" useFlexGap>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}><DataObjectRoundedIcon sx={{ color: 'var(--to-accent)', fontSize: 20 }} /><Typography sx={{ color: 'var(--to-text)', fontSize: '0.9rem' }}>Product engineering</Typography></Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}><AutoAwesomeRoundedIcon sx={{ color: 'var(--to-accent)', fontSize: 20 }} /><Typography sx={{ color: 'var(--to-text)', fontSize: '0.9rem' }}>Applied AI</Typography></Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}><CloudDoneRoundedIcon sx={{ color: '#1f9277', fontSize: 20 }} /><Typography sx={{ color: 'var(--to-text)', fontSize: '0.9rem' }}>Reliable delivery</Typography></Box>
        </Stack>
      </Box>
    </Box>
  );
}
