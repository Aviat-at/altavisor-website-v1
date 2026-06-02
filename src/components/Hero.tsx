'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import CloudDoneRoundedIcon from '@mui/icons-material/CloudDoneRounded';
import DataObjectRoundedIcon from '@mui/icons-material/DataObjectRounded';
import HubRoundedIcon from '@mui/icons-material/HubRounded';
import SectionLabel from './SectionLabel';

const promises = ['Custom-built', 'Full lifecycle', 'Production-ready'];

function DeliveryVisual() {
  const nodes = [
    { label: 'Product', sub: 'Design', top: '10%', left: '8%', color: '#ef5b42' },
    { label: 'AI', sub: 'Systems', top: '12%', right: '8%', color: '#5147d9' },
    { label: 'Cloud', sub: 'Delivery', bottom: '9%', left: '12%', color: '#1f9277' },
    { label: 'Quality', sub: 'Review', bottom: '10%', right: '10%', color: '#ef9f28' },
  ];

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: { xs: 400, md: 545 },
        borderRadius: { xs: '30px', md: '42px' },
        overflow: 'hidden',
        background: 'var(--av-visual)',
        border: '1px solid rgba(81,71,217,0.12)',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: '8%',
          borderRadius: '50%',
          border: '1px dashed rgba(81,71,217,0.22)',
          animation: 'spin 34s linear infinite',
          '@keyframes spin': { to: { transform: 'rotate(360deg)' } },
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: '20%',
          borderRadius: '50%',
          border: '1px solid rgba(81,71,217,0.14)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: { xs: 190, md: 230 },
          p: 2.5,
          borderRadius: '24px',
          background: 'var(--av-paper)',
          boxShadow: '0 24px 60px var(--av-shadow)',
          border: '1px solid rgba(81,71,217,0.12)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <Box sx={{ width: 32, height: 32, display: 'grid', placeItems: 'center', borderRadius: '10px', background: '#18231f', color: '#ffffff' }}>
            <HubRoundedIcon sx={{ fontSize: 18 }} />
          </Box>
          <Box>
            <Typography sx={{ color: 'var(--av-ink)', fontWeight: 700, fontSize: '0.94rem' }}>Delivery system</Typography>
            <Typography sx={{ color: 'var(--av-muted)', fontSize: '0.78rem' }}>One team, end to end</Typography>
          </Box>
        </Box>
        {['Discover the problem', 'Build the right system', 'Ship with confidence'].map((item, index) => (
          <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 0.7 }}>
            <Box sx={{ width: 18, height: 18, display: 'grid', placeItems: 'center', borderRadius: '50%', background: index === 2 ? '#e8f6ef' : '#f2f1ff' }}>
              <CheckCircleRoundedIcon sx={{ color: index === 2 ? '#1f9277' : '#5147d9', fontSize: 14 }} />
            </Box>
            <Typography sx={{ color: 'var(--av-text)', fontSize: '0.8rem', fontWeight: 600 }}>{item}</Typography>
          </Box>
        ))}
      </Box>

      {nodes.map((node) => (
        <Box
          key={node.label}
          sx={{
            position: 'absolute',
            top: node.top,
            bottom: node.bottom,
            left: node.left,
            right: node.right,
            width: { xs: 104, md: 122 },
            p: 1.5,
            borderRadius: '18px',
            background: 'var(--av-paper)',
            border: '1px solid rgba(81,71,217,0.1)',
            boxShadow: '0 14px 34px rgba(54,48,139,0.1)',
            animation: 'drift 5s ease-in-out infinite alternate',
            '@keyframes drift': { to: { transform: 'translateY(-9px)' } },
          }}
        >
          <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: node.color, mb: 1 }} />
          <Typography sx={{ color: 'var(--av-ink)', fontSize: '0.84rem', fontWeight: 700 }}>{node.label}</Typography>
          <Typography sx={{ color: 'var(--av-muted)', fontSize: '0.76rem' }}>{node.sub}</Typography>
        </Box>
      ))}

      <Box
        sx={{
          position: 'absolute',
          left: '7%',
          bottom: '35%',
          display: { xs: 'none', sm: 'flex' },
          alignItems: 'center',
          gap: 0.7,
          px: 1.2,
          py: 0.8,
          borderRadius: 999,
          background: '#18231f',
          color: '#ffffff',
        }}
      >
        <AutoAwesomeRoundedIcon sx={{ color: '#f6b735', fontSize: 14 }} />
        <Typography sx={{ fontSize: '0.74rem', fontWeight: 700 }}>AI where it earns its place</Typography>
      </Box>
    </Box>
  );
}

export default function Hero() {
  return (
    <Box
      component="section"
      id="hero"
      sx={{
        px: { xs: 2, md: '5vw' },
        pt: { xs: 13, md: 18 },
        pb: { xs: 7, md: 11 },
        background: 'var(--av-bg)',
        overflow: 'hidden',
      }}
    >
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.03fr) minmax(430px, 0.97fr)' }, gap: { xs: 5, md: 7 }, alignItems: 'center' }}>
        <Box>
          <SectionLabel>Waterloo, Ontario | Remote worldwide</SectionLabel>
          <Typography
            variant="h1"
            sx={{
              color: 'var(--av-ink)',
              fontSize: 'clamp(3rem, 7vw, 7rem)',
              lineHeight: 0.94,
              maxWidth: 820,
              mb: 3,
            }}
          >
            Software that moves the{' '}
            <Box component="span" sx={{ color: '#ef5b42' }}>
              work
            </Box>{' '}
            forward.
          </Typography>
          <Typography sx={{ color: 'var(--av-text)', fontSize: { xs: '1.05rem', md: '1.18rem' }, lineHeight: 1.75, maxWidth: 680, mb: 3 }}>
            Altavisor designs, builds, and deploys custom software for the problems off-the-shelf tools cannot solve. Web, mobile, AI, and infrastructure, handled by one senior team.
          </Typography>

          {/* Morgan feature callout */}
          <Box
            component="a"
            href="#contact"
            sx={{
              display: 'inline-flex', alignItems: 'flex-start', gap: 1.4,
              px: 2, py: 1.4, mb: 3, borderRadius: '14px',
              background: 'rgba(31,146,119,0.07)',
              border: '1px solid rgba(31,146,119,0.28)',
              textDecoration: 'none', cursor: 'pointer',
              transition: 'border-color 0.18s, background 0.18s',
              '&:hover': { background: 'rgba(31,146,119,0.13)', borderColor: 'rgba(31,146,119,0.5)' },
            }}
          >
            <Box sx={{
              mt: '2px', width: 28, height: 28, borderRadius: '8px', flexShrink: 0,
              background: 'linear-gradient(135deg,#1f9277,#5147d9)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <AutoAwesomeRoundedIcon sx={{ fontSize: 15, color: '#fff' }} />
            </Box>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 0.3 }}>
                <Typography sx={{ color: 'var(--av-ink)', fontWeight: 700, fontSize: '0.9rem', lineHeight: 1 }}>Meet Morgan</Typography>
                <Box sx={{ px: 0.8, py: '2px', borderRadius: '5px', background: '#1f9277', lineHeight: 1 }}>
                  <Typography sx={{ color: '#fff', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>New</Typography>
                </Box>
              </Box>
              <Typography sx={{ color: 'var(--av-text)', fontSize: '0.85rem', lineHeight: 1.5, maxWidth: 420 }}>
                Our AI advisor reviews your brief and maps a solution path before you ever talk to the team.
              </Typography>
            </Box>
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 4 }}>
            <Button
              href="#contact"
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{ alignSelf: { xs: 'stretch', sm: 'flex-start' }, color: '#ffffff', background: '#ef5b42', '&:hover': { background: '#d84a34' } }}
            >
              Check with Morgan
            </Button>
            <Button
              href="#projects"
              variant="outlined"
              sx={{ alignSelf: { xs: 'stretch', sm: 'flex-start' }, color: 'var(--av-ink)', borderColor: 'var(--av-line-strong)', '&:hover': { borderColor: 'var(--av-ink)', background: 'var(--av-paper)' } }}
            >
              Explore our work
            </Button>
          </Stack>
          <Stack direction="row" gap={2.2} flexWrap="wrap">
            {promises.map((promise) => (
              <Box key={promise} sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}>
                <CheckCircleRoundedIcon sx={{ color: '#1f9277', fontSize: 17 }} />
                <Typography sx={{ color: 'var(--av-text)', fontSize: '0.9rem', fontWeight: 600 }}>{promise}</Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        <DeliveryVisual />
      </Box>

      <Box
        sx={{
          mt: { xs: 5, md: 8 },
          pt: 3,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: { xs: 2, md: 4 },
          borderTop: '1px solid var(--av-line)',
        }}
      >
        <Typography sx={{ color: 'var(--av-ink)', fontSize: '0.86rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Built around your workflow
        </Typography>
        <Stack direction="row" spacing={{ xs: 2, md: 3 }} flexWrap="wrap" useFlexGap>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}><DataObjectRoundedIcon sx={{ color: '#5147d9', fontSize: 20 }} /><Typography sx={{ color: 'var(--av-text)', fontSize: '0.9rem' }}>Product engineering</Typography></Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}><AutoAwesomeRoundedIcon sx={{ color: '#ef5b42', fontSize: 20 }} /><Typography sx={{ color: 'var(--av-text)', fontSize: '0.9rem' }}>Applied AI</Typography></Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}><CloudDoneRoundedIcon sx={{ color: '#1f9277', fontSize: 20 }} /><Typography sx={{ color: 'var(--av-text)', fontSize: '0.9rem' }}>Reliable delivery</Typography></Box>
        </Stack>
      </Box>
    </Box>
  );
}
