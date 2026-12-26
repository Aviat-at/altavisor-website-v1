import type { Metadata } from 'next';
import MarketingPage from '@/components/MarketingPage';

export const metadata: Metadata = {
  title: 'ERP Product & Modules',
  description:
    'Explore TernOak ERP modules for customers, sales, jobs, production, purchasing, finance, users and business operations.',
  alternates: { canonical: '/product' },
};

export default function Page() {
  return (
    <MarketingPage
      eyebrow="The TernOak platform"
      title="One connected system for work, money and business relationships."
      intro="TernOak uses a master-data-first architecture: people and organizations become customers or suppliers; products and services carry pricing and cost context; sales, purchasing, jobs and accounting reuse those records. That continuity reduces duplicate entry and makes operational activity easier to trace."
      illustrationSrc="/illustrations/product_platform.webp"
      sections={[
        {
          title: 'Sales & customer operations',
          copy: 'Create a consistent commercial record from the first customer interaction through collection.',
          items: [
            'Maintain people, organizations, customer relationships and activity history — available',
            'Define products, services, prices, costs and customer-group discounts — available',
            'Prepare quotations and convert commercial activity into sales orders — available',
            'Create invoices, record payments and manage returns — available',
          ],
          illustrationSrc: '/illustrations/product_sales.webp',
        },
        {
          title: 'Jobs, production & profitability',
          copy: 'Connect what was promised with what was produced and what it actually cost.',
          items: [
            'Create customer work orders with priced products and services — available',
            'Record production output and operator activity — available',
            'Capture labour, material, overhead and other independent cost entries — available',
            'Compare estimated revenue and cost with actual profitability — available',
            'Dedicated project plans, tasks and schedules — planned',
          ],
          illustrationSrc: '/illustrations/product_jobs.webp',
        },
        {
          title: 'Printing pricing & costing',
          copy: 'Model flex and digital print work with inputs that reflect how the job consumes material and production capacity.',
          items: [
            'Calculate price from material width, used width and height — available',
            'Price independent used and off-cut dimensions — available',
            'Apply separate used-area and off-cut rates — available',
            'Enforce a configurable minimum charge — available',
            'Estimate material across used and off-cut area while applying ink cost to printed area — available',
          ],
          illustrationSrc: '/illustrations/printing.webp',
        },
        {
          title: 'Printing production control',
          copy: 'Preserve the commercial calculation when the work enters production, then compare it with recorded consumption.',
          items: [
            'Snapshot dimensions, rates, discount and calculation breakdown on each job — available',
            'Route work to departments such as Printing or Laser Cutting — available',
            'Assign employees and enforce dependencies between component jobs — available',
            'Capture material, ink, print time, labour time and waste — available',
            'Derive categorized actual cost entries from configured rates — available',
          ],
          illustrationSrc: '/illustrations/manufacturing.webp',
        },
        {
          title: 'Purchasing & supply',
          copy: 'Give supplier spending a controlled path from internal need to financial obligation.',
          items: [
            'Maintain supplier profiles, contacts and activity — available',
            'Create requisitions and purchase orders — available',
            'Record goods receipts, supplier bills and bill matching — available',
            'Process purchase returns and purchasing reports — available',
            'Real-time inventory and warehouse stock ledger — planned',
          ],
          illustrationSrc: '/illustrations/product_purchasing.webp',
        },
        {
          title: 'Finance & accounting',
          copy: 'Keep operational transactions closer to the financial records used to understand the company.',
          items: [
            'Configure a chart of accounts and post journal entries — available',
            'Manage accounts receivable and accounts payable — available',
            'Support cash, bank, tax and financial statement workflows — available',
            'Use accounting dashboards for financial control — available',
            'Cross-module analytical reporting service — in development',
          ],
          illustrationSrc: '/illustrations/product_finance.webp',
        },
        {
          title: 'Users, access & traceability',
          copy: 'Give each user the capabilities required for their role while preserving operational accountability.',
          items: [
            'Create and maintain user accounts — available',
            'Define roles and granular module/action permissions — available',
            'Protect write endpoints with capability-based access — available',
            'Review unified audit and activity records — partially available',
            'MFA, lockout and expanded security-event controls — planned',
          ],
          illustrationSrc: '/illustrations/product_platform.webp',
        },
        {
          title: 'Search, configuration & documents',
          copy: 'Help teams locate records and adapt the workspace without overstating unfinished platform functions.',
          items: [
            'Global search across core business record types — available',
            'Company settings and administration UI — in development',
            'Attachment listing — partial; upload workflow planned',
            'Workflow approvals and notification engine — planned',
          ],
          illustrationSrc: '/illustrations/product_platform.webp',
        },
        {
          title: 'Company-specific deployment',
          copy: 'TernOak is designed as one complete deployment per client company rather than a shared database.',
          items: [
            'A dedicated application and database boundary per company',
            'Managed deployment and operational support options',
            'Role-based application access and activity tracking',
            'Backup and recovery procedures aligned to the selected hosting scope',
          ],
          illustrationSrc: '/illustrations/product_platform.webp',
        },
        {
          title: 'Implementation & extension',
          copy: 'Technology services are delivered in support of a successful ERP outcome.',
          items: [
            'Business-process analysis and solution design',
            'Configuration, customization and document workflows',
            'Data assessment, mapping, migration and validation',
            'Custom integrations and API development',
            'User training, go-live planning and ongoing support',
          ],
          illustrationSrc: '/illustrations/field_service.webp',
        },
      ]}
    />
  );
}
