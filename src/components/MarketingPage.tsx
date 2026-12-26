'use client';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import CheckRounded from '@mui/icons-material/CheckRounded';
import SiteShell from './SiteShell';
import IllustrationCard from './IllustrationCard';

export type PageSection = {
  title: string;
  copy?: string;
  items?: string[];
  illustrationSrc?: string;
};

function getIllustrationForEyebrow(eyebrow: string, customSrc?: string) {
  if (customSrc) return customSrc;
  const lower = eyebrow.toLowerCase();
  if (lower.includes('print')) return '/illustrations/printing.webp';
  if (lower.includes('construct')) return '/illustrations/construction.webp';
  if (lower.includes('manufactur')) return '/illustrations/manufacturing.webp';
  if (lower.includes('hvac')) return '/illustrations/hvac.webp';
  if (lower.includes('plumb') || lower.includes('electric')) return '/illustrations/plumbing.webp';
  if (lower.includes('field') || lower.includes('service')) return '/illustrations/field_service.webp';
  if (lower.includes('product') || lower.includes('platform')) return '/illustrations/product_platform.webp';
  return '/illustrations/hero_erp.webp';
}

export default function MarketingPage({
  eyebrow,
  title,
  intro,
  sections,
  status,
  illustrationSrc,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: PageSection[];
  status?: string;
  illustrationSrc?: string;
}) {
  const heroImgSrc = getIllustrationForEyebrow(eyebrow, illustrationSrc);

  return (
    <SiteShell>
      {/* Hero Banner Section with Title on First Line */}
      <Box sx={{ px: { xs: 2, md: 4 }, py: { xs: 8, md: 12 }, overflow: 'hidden' }}>
        <Box sx={{ maxWidth: 1380, mx: 'auto' }}>
          {/* FIRST LINE: Eyebrow + Title / Headline */}
          <Box sx={{ mb: { xs: 4, lg: 6 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Typography
                sx={{
                  color: 'var(--to-accent)',
                  textTransform: 'uppercase',
                  letterSpacing: '.14em',
                  fontWeight: 800,
                  fontSize: '.76rem',
                }}
              >
                {eyebrow}
              </Typography>
              {status && (
                <Chip
                  label={status}
                  size="small"
                  sx={{ fontWeight: 800, bgcolor: 'rgba(184,79,45,.1)', color: 'var(--to-accent)' }}
                />
              )}
            </Box>

            <Typography
              component="h1"
              sx={{
                fontFamily: 'var(--font-syne)',
                color: 'var(--to-ink)',
                fontWeight: 700,
                fontSize: 'clamp(2.8rem,5.5vw,5.5rem)',
                lineHeight: .96,
                letterSpacing: '-.07em',
                maxWidth: 1100,
              }}
            >
              {title}
            </Typography>
          </Box>

          {/* SECOND LINE: Content Intro (Left) & Hero Image (Right) */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: '1fr 1.05fr' },
              gap: { xs: 6, lg: 8 },
              alignItems: 'center',
            }}
          >
            <Box>
              <Typography
                sx={{
                  color: 'var(--to-text)',
                  fontSize: { xs: '1.08rem', md: '1.25rem' },
                  lineHeight: 1.75,
                  maxWidth: 780,
                }}
              >
                {intro}
              </Typography>

              <Box sx={{ display: 'flex', gap: 1.5, mt: 4, flexWrap: 'wrap' }}>
                <Button
                  component={Link}
                  href="/contact?intent=demo"
                  variant="contained"
                  endIcon={<ArrowForwardRounded />}
                  sx={{ bgcolor: '#B84F2D', color: '#fff', '&:hover': { bgcolor: '#9C4024' } }}
                >
                  Request a demo
                </Button>
                <Button
                  component={Link}
                  href="/product"
                  variant="outlined"
                  sx={{ color: 'var(--to-ink)', borderColor: 'var(--to-line-strong)' }}
                >
                  Explore the product
                </Button>
              </Box>
            </Box>

            <Box
              sx={{
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                transform: { lg: 'scale(1.15)' },
                transformOrigin: 'center center',
              }}
            >
              <IllustrationCard
                src={heroImgSrc}
                alt={`${eyebrow} ERP Illustration`}
                aspectRatio="1.05/1"
                plain
                priority
              />
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Sections Grid / Showcase */}
      <Box sx={{ px: { xs: 2, md: 4 }, pb: { xs: 9, md: 14 } }}>
        <Box sx={{ maxWidth: 1380, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {sections.map((s, i) => {
            const hasIllustration = Boolean(s.illustrationSrc);
            const isDarkCard = i === 0 && !hasIllustration;

            if (hasIllustration) {
              const isEven = i % 2 === 0;
              return (
                <Box
                  key={s.title}
                  sx={{
                    p: { xs: 3, md: 5 },
                    borderRadius: 5,
                    bgcolor: 'var(--to-paper)',
                    border: '1px solid var(--to-line)',
                    boxShadow: '0 12px 35px rgba(184,79,45,0.05)',
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
                    gap: { xs: 4, lg: 6 },
                    alignItems: 'center',
                    transition: 'transform 0.3s ease, border-color 0.3s ease',
                    '&:hover': {
                      borderColor: '#B84F2D',
                      transform: 'translateY(-3px)',
                    },
                  }}
                >
                  <Box sx={{ order: { xs: 2, lg: isEven ? 1 : 2 } }}>
                    <Typography
                      component="h2"
                      sx={{
                        fontFamily: 'var(--font-syne)',
                        fontWeight: 700,
                        fontSize: 'clamp(1.8rem,3vw,2.5rem)',
                        letterSpacing: '-.04em',
                        color: 'var(--to-ink)',
                      }}
                    >
                      {s.title}
                    </Typography>

                    {s.copy && (
                      <Typography sx={{ color: 'var(--to-text)', lineHeight: 1.75, mt: 1.5, fontSize: '1.05rem' }}>
                        {s.copy}
                      </Typography>
                    )}

                    {s.items && (
                      <Box sx={{ display: 'grid', gap: 1.3, mt: 3 }}>
                        {s.items.map((x) => (
                          <Typography key={x} sx={{ display: 'flex', gap: 1.2, color: 'var(--to-ink)', fontWeight: 600, fontSize: '.95rem' }}>
                            <CheckRounded sx={{ fontSize: 19, color: '#26866a', mt: .2 }} />
                            {x}
                          </Typography>
                        ))}
                      </Box>
                    )}
                  </Box>

                  <Box sx={{ order: { xs: 1, lg: isEven ? 2 : 1 }, transform: { lg: 'scale(1.1)' } }}>
                    <IllustrationCard
                      src={s.illustrationSrc!}
                      alt={`${s.title} Illustration`}
                      aspectRatio="1.25/1"
                      plain
                    />
                  </Box>
                </Box>
              );
            }

            return (
              <Box
                key={s.title}
                sx={{
                  p: { xs: 3, md: 4.5 },
                  borderRadius: 4,
                  bgcolor: isDarkCard ? '#28171D' : 'var(--to-paper)',
                  border: '1px solid var(--to-line)',
                  color: isDarkCard ? '#fff' : 'var(--to-ink)',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 15px 35px rgba(184,79,45,0.08)',
                  },
                }}
              >
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: 'var(--font-syne)',
                    fontWeight: 700,
                    fontSize: 'clamp(1.6rem,2.5vw,2.3rem)',
                    letterSpacing: '-.04em',
                  }}
                >
                  {s.title}
                </Typography>
                {s.copy && (
                  <Typography
                    sx={{
                      color: isDarkCard ? 'rgba(255,255,255,.68)' : 'var(--to-text)',
                      lineHeight: 1.75,
                      mt: 1.5,
                    }}
                  >
                    {s.copy}
                  </Typography>
                )}
                {s.items && (
                  <Box sx={{ display: 'grid', gap: 1.3, mt: 2.5 }}>
                    {s.items.map((x) => (
                      <Typography
                        key={x}
                        sx={{
                          display: 'flex',
                          gap: 1.2,
                          color: isDarkCard ? 'rgba(255,255,255,.82)' : 'var(--to-text)',
                          lineHeight: 1.55,
                        }}
                      >
                        <CheckRounded sx={{ fontSize: 19, color: isDarkCard ? '#F0B66E' : '#26866a', mt: .2 }} />
                        {x}
                      </Typography>
                    ))}
                  </Box>
                )}
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* CTA Section */}
      <Box sx={{ px: { xs: 2, md: 4 }, pb: 10 }}>
        <Box
          sx={{
            maxWidth: 1380,
            mx: 'auto',
            p: { xs: 4, md: 7 },
            borderRadius: 5,
            bgcolor: '#B84F2D',
            color: '#fff',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 3,
            flexWrap: 'wrap',
          }}
        >
          <Box>
            <Typography
              component="h2"
              sx={{
                fontFamily: 'var(--font-syne)',
                fontSize: 'clamp(2rem,4vw,3.7rem)',
                fontWeight: 700,
                letterSpacing: '-.05em',
              }}
            >
              Ready to connect the way your business works?
            </Typography>
            <Typography sx={{ mt: 1, color: '#ffffff' }}>
              Talk to our team to build an ERP environment tailored to your exact industry handoffs.
            </Typography>
          </Box>
          <Button
            component={Link}
            href="/contact?intent=demo"
            variant="contained"
            sx={{ bgcolor: '#28171D', color: '#fff', '&:hover': { bgcolor: '#3A232C' } }}
          >
            Talk to our ERP team
          </Button>
        </Box>
      </Box>
    </SiteShell>
  );
}
