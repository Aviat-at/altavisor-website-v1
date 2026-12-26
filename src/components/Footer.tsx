'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import BrandLogo from './BrandLogo';

const links = [
  { label: 'Expertise', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <Box component="footer" sx={{ px: { xs: 2, md: '5vw' }, pt: 6, pb: 3, background: '#28171D' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', flexDirection: { xs: 'column', md: 'row' }, gap: 3.5, pb: 5, borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
        <Box>
          <Box sx={{ mb: 1.8 }}><BrandLogo tone="dark" width={180} /></Box>
          <Typography sx={{ color: 'rgba(255,255,255,0.72)', fontSize: '1rem', lineHeight: 1.7, maxWidth: 430 }}>
            Custom software, applied AI, and reliable delivery for the problems worth solving well.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 2.2, md: 3.2 }, alignItems: 'flex-start' }}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} style={{ color: 'rgba(255,255,255,0.86)', fontSize: '0.98rem', fontWeight: 600, textDecoration: 'none' }}>
              {link.label}
            </Link>
          ))}
        </Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, pt: 2.5 }}>
        <Typography sx={{ color: 'rgba(255,255,255,0.58)', fontSize: '0.86rem' }}>© {new Date().getFullYear()} TernOak. All rights reserved.</Typography>
        <Typography sx={{ color: 'rgba(255,255,255,0.58)', fontSize: '0.86rem' }}>Waterloo, Ontario, Canada</Typography>
      </Box>
    </Box>
  );
}
