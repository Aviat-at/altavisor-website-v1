'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import SectionLabel from './SectionLabel';

const promises = ['Clear scope', 'Honest fit assessment', 'Practical next step'];

function openMorganChat() {
  document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => window.dispatchEvent(new CustomEvent('open-morgan-chat')), 500);
}

export default function DiscoveryCTA() {
  return (
    <Box component="section" id="discovery" sx={{ px: { xs: 2, md: '5vw' }, py: { xs: 8, md: 11 }, background: 'var(--av-bg)' }}>
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          px: { xs: 3, md: 7 },
          py: { xs: 5, md: 7 },
          borderRadius: { xs: '28px', md: '38px' },
          background: '#5147d9',
        }}
      >
        <Box sx={{ position: 'absolute', width: 340, height: 340, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.14)', right: -90, top: -120 }} />
        <Box sx={{ position: 'absolute', width: 220, height: 220, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.13)', right: 20, bottom: -130 }} />
        <Box sx={{ position: 'relative', maxWidth: 760 }}>
          <SectionLabel>Start a conversation</SectionLabel>
          <Typography variant="h2" sx={{ color: '#ffffff', fontSize: { xs: '2.5rem', md: '4.7rem' }, lineHeight: 0.98, mb: 2.4 }}>
            Bring us the problem. Leave with a direction.
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.84)', fontSize: { xs: '1.04rem', md: '1.14rem' }, lineHeight: 1.75, maxWidth: 650, mb: 3 }}>
            Start with a free 30-minute working session. We will map what is worth building, what can wait, and whether we are the right team for the work.
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
            {promises.map((promise) => (
              <Box key={promise} sx={{ display: 'flex', alignItems: 'center', gap: 0.55 }}>
                <CheckCircleRoundedIcon sx={{ color: '#b9f0d5', fontSize: 17 }} />
                <Typography sx={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.9rem', fontWeight: 700 }}>{promise}</Typography>
              </Box>
            ))}
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ xs: 'stretch', sm: 'center' }}>
            <Button
              href="#contact"
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{ color: '#18231f', background: '#ffffff', '&:hover': { background: '#fff2ee' } }}
            >
              Book a discovery call
            </Button>

            {/* Morgan secondary CTA */}
            <Box
              role="button"
              tabIndex={0}
              onClick={openMorganChat}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMorganChat(); } }}
              sx={{
                display: 'inline-flex', alignItems: 'center', gap: 1.2,
                px: 2, py: 1.1, borderRadius: '10px', cursor: 'pointer',
                border: '1px solid rgba(255,255,255,0.3)',
                background: 'rgba(255,255,255,0.08)',
                transition: 'background 0.18s, border-color 0.18s',
                '&:hover': { background: 'rgba(255,255,255,0.15)', borderColor: 'rgba(255,255,255,0.5)' },
              }}
            >
              <Box sx={{
                width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                background: 'linear-gradient(135deg,#1f9277,#5147d9)',
                border: '1.5px solid rgba(255,255,255,0.4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <AutoAwesomeRoundedIcon sx={{ fontSize: 12, color: '#fff' }} />
              </Box>
              <Typography sx={{ color: '#fff', fontSize: '0.9rem', fontWeight: 600, lineHeight: 1 }}>
                Start with Morgan
              </Typography>
            </Box>
          </Stack>

          {/* Morgan context note */}
          <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem', mt: 2 }}>
            Not ready for a call? Morgan will ask two quick questions and connect you with the right expert.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
