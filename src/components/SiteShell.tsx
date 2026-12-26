'use client';
import { useState } from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import MenuRounded from '@mui/icons-material/MenuRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import ArrowOutwardRounded from '@mui/icons-material/ArrowOutwardRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import MorganChat from './MorganChat';
import BrandLogo from './BrandLogo';

const links = [
  ['Product','/product'], ['Solutions','/solutions'], ['Industries','/industries'],
  ['AI','/ai'], ['Pricing','/pricing'], ['Resources','/resources'], ['About','/about'], ['Contact','/contact'],
];

export function Header() {
  const [open,setOpen]=useState(false);
  return <Box component="header" sx={{ position:'sticky',top:0,zIndex:20,bgcolor:'var(--to-nav)',backdropFilter:'blur(18px)',borderBottom:'1px solid var(--to-line)' }}><Box sx={{ maxWidth:1440,mx:'auto',height:76,px:{xs:2,md:4},display:'flex',alignItems:'center' }}>
    <Link href="/" aria-label="TernOak home" style={{textDecoration:'none', display:'inline-flex'}}><BrandLogo /></Link>
    <Box component="nav" aria-label="Main navigation" sx={{ ml:'auto',display:{xs:'none',lg:'flex'},alignItems:'center',gap:2.5 }}>{links.map(([label,href])=><Link key={href} href={href} style={{textDecoration:'none'}}><Typography sx={{ color:'var(--to-text)',fontSize:'.9rem',fontWeight:700,'&:hover':{color:'var(--to-accent)'} }}>{label}</Typography></Link>)}<Button component={Link} href="/contact?intent=demo" variant="contained" endIcon={<ArrowOutwardRounded />} sx={{ bgcolor:'var(--to-ink)',color:'var(--to-bg)','&:hover':{bgcolor:'#B84F2D',color:'#fff'} }}>Request a demo</Button></Box>
    <IconButton aria-label="Open menu" onClick={()=>setOpen(true)} sx={{ml:'auto',display:{lg:'none'},color:'var(--to-ink)'}}><MenuRounded /></IconButton>
  </Box><Drawer anchor="right" open={open} onClose={()=>setOpen(false)} PaperProps={{sx:{width:310,maxWidth:'100vw',bgcolor:'var(--to-bg)',p:3}}}><Box sx={{display:'flex',justifyContent:'space-between',mb:4}}><BrandLogo width={150} /><IconButton aria-label="Close menu" onClick={()=>setOpen(false)}><CloseRounded/></IconButton></Box>{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)} style={{textDecoration:'none'}}><Typography sx={{color:'var(--to-ink)',fontWeight:700,fontSize:'1.1rem',py:1.3}}>{label}</Typography></Link>)}<Button component={Link} href="/contact?intent=demo" variant="contained" sx={{mt:2,bgcolor:'#B84F2D'}}>Request a demo</Button></Drawer></Box>;
}

export function Footer() {
  return <Box component="footer" sx={{bgcolor:'#28171D',color:'#fff',px:{xs:2,md:4},py:7}}><Box sx={{maxWidth:1380,mx:'auto',display:'grid',gridTemplateColumns:{xs:'1fr',md:'1.3fr 2fr'},gap:5}}><Box><Link href="/" aria-label="TernOak home"><BrandLogo tone="dark" width={192} /></Link><Typography sx={{color:'rgba(255,255,255,.65)',mt:1.5,maxWidth:410,lineHeight:1.7}}>AI-powered ERP for businesses where customers, people, materials, money, and work must move together.</Typography></Box><Box sx={{display:'flex',flexWrap:'wrap',gap:3,alignContent:'start'}}>{[...links,['Privacy','/privacy']].map(([label,href])=><Link key={href} href={href} style={{color:'rgba(255,255,255,.75)',textDecoration:'none',fontWeight:600}}>{label}</Link>)}</Box></Box><Box sx={{maxWidth:1380,mx:'auto',mt:6,pt:3,borderTop:'1px solid rgba(255,255,255,.12)',display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:1}}><Typography sx={{fontSize:'.85rem',color:'rgba(255,255,255,.5)'}}>© {new Date().getFullYear()} TernOak. All rights reserved.</Typography><Typography sx={{fontSize:'.85rem',color:'rgba(255,255,255,.5)'}}>Waterloo, Ontario · Serving Canadian and international businesses</Typography></Box></Box>;
}

function MorganLauncher() {
  const [open, setOpen] = useState(false);

  return <>
    <Button
      onClick={() => setOpen(true)}
      variant="contained"
      startIcon={<AutoAwesomeRounded />}
      aria-label="Ask Morgan about your ERP needs"
      sx={{
        position: 'fixed',
        right: { xs: 16, md: 28 },
        bottom: { xs: 16, md: 28 },
        zIndex: 30,
        bgcolor: '#B84F2D',
        color: '#fff',
        px: { xs: 2, md: 2.6 },
        py: 1.4,
        boxShadow: '0 14px 34px rgba(40,23,29,.28)',
        '&:hover': { bgcolor: '#9C4024' },
      }}
    >
      <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>Ask Morgan</Box>
      <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>Morgan</Box>
    </Button>
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      aria-label="Chat with Morgan, TernOak ERP advisor"
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          bgcolor: 'transparent',
          backgroundImage: 'none',
          boxShadow: 'none',
          overflow: 'visible',
          m: { xs: 1.5, sm: 3 },
          width: { xs: 'calc(100% - 24px)', sm: '100%' },
        },
      }}
    >
      <MorganChat onClose={() => setOpen(false)} />
    </Dialog>
  </>;
}

export default function SiteShell({children}:{children:React.ReactNode}) { return <><Header/><Box component="main" id="main-content" tabIndex={-1}>{children}</Box><Footer/><MorganLauncher/></>; }
