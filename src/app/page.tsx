import type { Metadata } from 'next';
import ERPHome from '@/components/ERPHome';

// The root layout's title template does not apply to this segment, so this
// title is used verbatim and carries the brand itself.
export const metadata: Metadata = {
  title: 'TernOak ERP | AI-Powered Business Management Software',
  description:
    'AI-powered ERP for construction, manufacturing, HVAC, field-service, printing and other operational businesses. Connect customers, quotations, jobs, production, purchasing, finance and profitability in one system.',
  alternates: { canonical: '/' },
};

export default function Home() {
  return <ERPHome />;
}
