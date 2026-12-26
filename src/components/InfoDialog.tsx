'use client';
import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Typography from '@mui/material/Typography';
import { PopupCloseButton, PopupReadingBlocks, PopupTags, popupPaperSx } from './PopupContent';

export interface InfoDialogItem {
  eyebrow: string;
  title: string;
  summary: string;
  details: string[];
  highlights?: string[];
  icon?: ReactNode;
  accent?: string;
}

export default function InfoDialog({
  item,
  open,
  onClose,
}: {
  item: InfoDialogItem | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!item) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{ sx: popupPaperSx }}
    >
      <DialogContent sx={{ p: 0 }}>
        <Box sx={{ height: 5, background: item.accent ?? '#B84F2D' }} />
        <Box sx={{ p: { xs: 2.5, sm: 4, md: 4.5 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2, mb: 2.8 }}>
            <Box>
              <Typography sx={{ color: item.accent ?? 'var(--to-accent)', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', mb: 0.8 }}>
                {item.eyebrow}
              </Typography>
              <Typography variant="h4" sx={{ color: 'var(--to-ink)', fontSize: { xs: '1.65rem', md: '2.15rem' }, lineHeight: 1.12 }}>
                {item.title}
              </Typography>
            </Box>
            <PopupCloseButton onClick={onClose} />
          </Box>
          {item.icon && (
            <Box sx={{ display: 'inline-grid', placeItems: 'center', width: 46, height: 46, mb: 2, borderRadius: '14px', color: item.accent ?? 'var(--to-accent)', background: 'var(--to-soft)' }}>
              {item.icon}
            </Box>
          )}
          <Typography sx={{ color: 'var(--to-popup-text)', fontSize: { xs: '1.04rem', sm: '1.14rem' }, lineHeight: 1.75, mb: 2.8 }}>
            {item.summary}
          </Typography>
          <PopupReadingBlocks paragraphs={item.details} />
          {item.highlights && <PopupTags items={item.highlights} />}
        </Box>
      </DialogContent>
    </Dialog>
  );
}
