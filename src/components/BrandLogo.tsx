'use client';

import Box from '@mui/material/Box';

export default function BrandLogo({ tone = 'auto', width = 162 }: { tone?: 'auto' | 'dark'; width?: number }) {
  const imageStyle = { display: 'block', width: '100%', height: 'auto' };

  return (
    <Box component="span" sx={{ display: 'inline-flex', width, maxWidth: '100%', flexShrink: 0, verticalAlign: 'middle' }}>
      {tone === 'dark' ? (
        <Box component="img" src="/brand/ternoak-logo-dark.svg" alt="TernOak" width={1856} height={497} sx={imageStyle} />
      ) : (
        <>
          <Box component="img" src="/brand/ternoak-logo.svg" alt="TernOak" width={1856} height={497}
            sx={{ ...imageStyle, '[data-theme="dark"] &': { display: 'none' } }} />
          <Box component="img" src="/brand/ternoak-logo-dark.svg" alt="TernOak" width={1856} height={497}
            sx={{ ...imageStyle, display: 'none', '[data-theme="dark"] &': { display: 'block' } }} />
        </>
      )}
    </Box>
  );
}
