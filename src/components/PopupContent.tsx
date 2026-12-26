'use client';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

export const popupPaperSx = {
  width: 'min(780px, calc(100% - 24px))',
  maxHeight: 'min(88vh, 920px)',
  m: { xs: 1.5, sm: 3 },
  overflow: 'hidden',
  color: 'var(--to-ink)',
  background: 'var(--to-paper)',
  border: '1px solid var(--to-popup-line)',
  borderRadius: { xs: '20px', sm: '28px' },
  boxShadow: '0 28px 80px var(--to-popup-shadow)',
};

export function PopupCloseButton({ onClick }: { onClick: () => void }) {
  return (
    <IconButton
      onClick={onClick}
      aria-label="Close details"
      sx={{
        flexShrink: 0,
        mt: -0.75,
        mr: -0.75,
        color: 'var(--to-ink)',
        background: 'var(--to-soft)',
        border: '1px solid var(--to-line)',
        '&:hover': { color: 'var(--to-accent)', background: 'var(--to-popup-panel)' },
      }}
    >
      <CloseRoundedIcon />
    </IconButton>
  );
}

export function PopupReadingBlocks({ paragraphs }: { paragraphs: string[] }) {
  return (
    <Box sx={{ display: 'grid', gap: 1.4 }}>
      {paragraphs.map((paragraph, index) => (
        <Box
          key={paragraph}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '30px 1fr' },
            gap: { xs: 0.8, sm: 1.6 },
            p: { xs: 2, sm: 2.25 },
            borderRadius: '16px',
            border: '1px solid var(--to-popup-line)',
            background: 'var(--to-popup-panel)',
          }}
        >
          <Typography
            sx={{
              color: 'var(--to-accent)',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.12em',
              pt: { sm: 0.35 },
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </Typography>
          <Typography sx={{ color: 'var(--to-popup-text)', fontSize: { xs: '1rem', sm: '1.08rem' }, lineHeight: 1.82 }}>
            {paragraph}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

export function PopupTags({
  items,
  label = 'What this includes',
}: {
  items: string[];
  label?: string;
}) {
  return (
    <Box sx={{ pt: 3, mt: 3, borderTop: '1px solid var(--to-popup-line)' }}>
      <Typography
        sx={{
          color: 'var(--to-ink)',
          fontSize: '0.78rem',
          fontWeight: 800,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          mb: 1.4,
        }}
      >
        {label}
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8 }}>
        {items.map((item) => (
          <Typography
            key={item}
            sx={{
              px: 1.35,
              py: 0.7,
              color: 'var(--to-popup-text)',
              fontSize: '0.88rem',
              fontWeight: 700,
              lineHeight: 1.35,
              borderRadius: 999,
              border: '1px solid var(--to-popup-line)',
              background: 'var(--to-popup-panel)',
            }}
          >
            {item}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}
