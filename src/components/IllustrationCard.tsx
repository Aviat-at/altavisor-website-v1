'use client';
import Image from 'next/image';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';

interface MetricBadge {
  label: string;
  value: string;
  color?: string;
}

interface IllustrationCardProps {
  src?: string;
  alt?: string;
  title?: string;
  badgeText?: string;
  metrics?: MetricBadge[];
  aspectRatio?: string;
  priority?: boolean;
  plain?: boolean;
  children?: React.ReactNode;
}

export default function IllustrationCard({
  src,
  alt = 'TernOak Vector Illustration',
  title = 'TernOak Operations Platform',
  badgeText,
  metrics,
  aspectRatio = '1/1',
  priority = false,
  plain = false,
  children,
}: IllustrationCardProps) {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        mx: 'auto',
        perspective: '1000px',
      }}
    >
      {/* Background ambient glow blob (Only shown when not plain) */}
      {!plain && (
        <Box
          sx={{
            position: 'absolute',
            top: '-8%',
            left: '-8%',
            right: '-8%',
            bottom: '-8%',
            background:
              'radial-gradient(circle, rgba(184,79,45,0.18) 0%, rgba(232,93,63,0.08) 45%, rgba(0,0,0,0) 70%)',
            filter: 'blur(35px)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Main Glass Browser Frame / Transparent Wrapper */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          borderRadius: plain ? 0 : { xs: 3, md: 5 },
          overflow: 'hidden',
          bgcolor: plain ? 'transparent' : 'var(--to-paper)',
          border: plain ? 'none' : '1px solid var(--to-line)',
          boxShadow: plain
            ? 'none'
            : '0 25px 65px -12px rgba(184,79,45,0.15), 0 8px 24px -6px rgba(0,0,0,0.06)',
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease',
          '&:hover': plain
            ? { transform: 'translateY(-4px)' }
            : {
                transform: 'translateY(-6px) rotateX(1deg)',
                boxShadow: '0 35px 80px -15px rgba(184,79,45,0.25), 0 12px 32px -6px rgba(0,0,0,0.1)',
              },
        }}
      >
        {/* Top Window Navigation Bar (Hidden when plain=true) */}
        {!plain && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              px: 2.5,
              py: 1.5,
              bgcolor: 'var(--to-soft-alt)',
              borderBottom: '1px solid var(--to-line)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#B84F2D' }} />
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#f5bf42' }} />
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#26866a' }} />
              <Typography
                sx={{
                  ml: 1.5,
                  fontSize: '.75rem',
                  fontWeight: 700,
                  color: 'var(--to-muted)',
                  letterSpacing: '.03em',
                }}
              >
                {title}
              </Typography>
            </Box>

            {badgeText && (
              <Chip
                size="small"
                label={badgeText}
                sx={{
                  bgcolor: 'rgba(184,79,45,0.14)',
                  color: 'var(--to-accent)',
                  fontWeight: 800,
                  fontSize: '.68rem',
                  height: 22,
                }}
              />
            )}
          </Box>
        )}

        {/* Illustration Container */}
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: aspectRatio,
            bgcolor: 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          {children ? (
            children
          ) : src ? (
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              priority={priority}
              style={{
                objectFit: 'contain',
                objectPosition: 'center',
                filter: 'none',
                transition: 'transform 0.6s ease',
              }}
            />
          ) : null}
        </Box>
      </Box>

      {/* Floating Metric Badges overlay */}
      {metrics && metrics.length > 0 && (
        <Box
          sx={{
            position: 'absolute',
            bottom: -20,
            right: { xs: 10, md: -15 },
            zIndex: 2,
            display: 'flex',
            gap: 1.5,
            flexWrap: 'wrap',
            '@keyframes float': {
              from: { transform: 'translateY(0)' },
              to: { transform: 'translateY(-8px)' },
            },
          }}
        >
          {metrics.map((m, idx) => (
            <Box
              key={m.label}
              sx={{
                px: 2,
                py: 1,
                bgcolor: 'var(--to-paper)',
                border: '1px solid var(--to-line)',
                borderRadius: 3,
                boxShadow: '0 12px 30px rgba(184,79,45,0.15)',
                backdropFilter: 'blur(10px)',
                animation: `float 4s ease-in-out infinite alternate ${idx * 0.8}s`,
                '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                display: 'flex',
                alignItems: 'center',
                gap: 1.2,
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  bgcolor: m.color || '#B84F2D',
                  boxShadow: `0 0 8px ${m.color || '#B84F2D'}`,
                }}
              />
              <Box>
                <Typography
                  sx={{
                    fontSize: '.85rem',
                    fontWeight: 800,
                    color: 'var(--to-ink)',
                    lineHeight: 1.1,
                  }}
                >
                  {m.value}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '.66rem',
                    fontWeight: 600,
                    color: 'var(--to-muted)',
                  }}
                >
                  {m.label}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
