import type { Metadata } from 'next';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import SiteShell from '@/components/SiteShell';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What this website collects when you contact TernOak or chat with Morgan, and how to have it removed.',
  alternates: { canonical: '/privacy' },
};

const sections: { title: string; body: string[] }[] = [
  {
    title: 'What we collect',
    body: [
      'Demo request form: your name, business name, email and business needs, plus anything optional you add, such as your phone number, industry, company size or current system.',
      'Morgan chat: your name, your email and the messages you type. Please do not share passwords, payment details or other sensitive information in the chat.',
      'Like most websites, our hosting provider also processes technical details such as your IP address to deliver pages and prevent abuse.',
    ],
  },
  {
    title: 'Why we use it',
    body: [
      'We use these details to answer your request and to prepare a relevant conversation about your business. We do not sell them.',
    ],
  },
  {
    title: 'Who processes it for us',
    body: [
      'Morgan is an AI assistant. Your name, email and messages are sent to our AI provider, Anthropic, to write its replies.',
      'Form requests and finished chats are emailed to our team through our email provider, Resend. Our hosting provider runs the website.',
      'These providers may process information outside Canada.',
    ],
  },
  {
    title: 'Cookies and browser storage',
    body: [
      'We do not use advertising or analytics cookies. Your browser stores one setting, your light or dark theme choice.',
    ],
  },
  {
    title: 'Your choices',
    body: [
      'You can ask to see, correct or delete the details you sent us by emailing hello@ternoak.com. You can also contact us by email instead of using the form or the chat.',
    ],
  },
];

export default function Page() {
  return (
    <SiteShell>
      <Box sx={{ px: { xs: 2, md: 4 }, py: { xs: 8, md: 12 } }}>
        <Box sx={{ maxWidth: 820, mx: 'auto' }}>
          <Typography
            component="h1"
            sx={{ fontFamily: 'var(--font-syne)', color: 'var(--to-ink)', fontWeight: 700, fontSize: 'clamp(2.6rem,5vw,4.5rem)', lineHeight: 1, letterSpacing: '-.05em' }}
          >
            Privacy
          </Typography>
          <Typography sx={{ color: 'var(--to-muted)', mt: 2 }}>Last updated 26 December 2026</Typography>
          {sections.map((section) => (
            <Box component="section" key={section.title} sx={{ mt: 5 }}>
              <Typography component="h2" sx={{ color: 'var(--to-ink)', fontWeight: 700, fontSize: '1.4rem' }}>
                {section.title}
              </Typography>
              {section.body.map((text) => (
                <Typography key={text} sx={{ color: 'var(--to-text)', lineHeight: 1.75, mt: 1.5 }}>
                  {text}
                </Typography>
              ))}
            </Box>
          ))}
          <Typography sx={{ color: 'var(--to-text)', mt: 5 }}>
            Questions? <Link href="/contact" style={{ color: 'inherit' }}>Contact us</Link>.
          </Typography>
        </Box>
      </Box>
    </SiteShell>
  );
}
