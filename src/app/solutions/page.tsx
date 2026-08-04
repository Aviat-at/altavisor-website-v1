import type { Metadata } from 'next';
import MarketingPage from '@/components/MarketingPage';

export const metadata: Metadata = {
  title: 'ERP Solutions | Altavisor',
  description:
    'Connect customer lifecycle, jobs, purchasing, production, finance and operational teams with Altavisor ERP.',
};

export default function Page() {
  return (
    <MarketingPage
      eyebrow="Business solutions"
      title="Turn fragmented operations into connected workflows."
      intro="ERP selection should begin with the outcome your business needs—not a list of disconnected features. Altavisor combines verified product capabilities with implementation work to improve the complete flow of information, responsibility and financial control."
      illustrationSrc="/illustrations/hero_erp_transparent.png"
      sections={[
        {
          title: 'Manage the customer lifecycle',
          copy: 'Use one customer context across contacts, organizations, commercial terms, prices, quotations, sales orders, invoices, returns and payments.',
          items: [
            'Reduce repeated customer and line-item entry',
            'Preserve commercial history as work progresses',
            'Give sales and finance a consistent record',
          ],
          illustrationSrc: '/illustrations/product_sales.png',
        },
        {
          title: 'Control jobs & profitability',
          copy: 'Turn approved customer work into structured jobs with priced items, production reporting and cost entries.',
          items: [
            'Compare estimated and actual results',
            'Identify cost pressure before final review',
            'Keep production evidence with the job record',
          ],
          illustrationSrc: '/illustrations/product_jobs.png',
        },
        {
          title: 'Price print work consistently',
          copy: 'Use dedicated Flex Printing models instead of forcing dimensional print work into a generic quantity price.',
          items: [
            'Separate used-area and off-cut charges',
            'Apply minimum-charge protection',
            'Keep the full calculation breakdown with the job',
            'Add finishing and delivery services without losing the base print price',
          ],
          illustrationSrc: '/illustrations/product_jobs.png',
        },
        {
          title: 'Improve purchasing control',
          copy: 'Move internal demand through requisition, purchase order, receipt, supplier bill matching and returns.',
          items: [
            'Make purchasing status easier to follow',
            'Keep supplier activity connected',
            'Reduce gaps between receiving and payables',
          ],
          illustrationSrc: '/illustrations/product_purchasing.png',
        },
        {
          title: 'Connect office & operations',
          copy: 'Use shared customer, product, supplier and job records so teams work from the same operational context.',
          items: [
            'Find core records through global search',
            'Limit actions by role and capability',
            'Review activity and audit history where available',
          ],
          illustrationSrc: '/illustrations/hero_erp_transparent.png',
        },
        {
          title: 'Strengthen financial control',
          copy: 'Connect receivables, payables and journal activity with the operational transactions that created them.',
          items: [
            'Maintain chart-of-accounts discipline',
            'Track customer and supplier balances',
            'Review bank, cash, tax and statements',
          ],
          illustrationSrc: '/illustrations/product_finance.png',
        },
        {
          title: 'Prepare for inventory',
          copy: 'Purchasing receipt and sales delivery hooks are designed to connect to the planned inventory ledger. Until it ships, Altavisor does not represent stock automation as available.',
          items: [
            'Document current stock workflows during discovery',
            'Use product cost and job cost records today',
            'Plan migration to future warehouse controls deliberately',
          ],
          illustrationSrc: '/illustrations/product_purchasing.png',
        },
        {
          title: 'Introduce AI responsibly',
          copy: 'Morgan can identify relevant ERP functions during discovery today. Native in-product AI actions remain planned and will be designed around drafts, permissions and human review.',
          items: [
            'Translate operational problems into module recommendations',
            'Separate available functions from roadmap requests',
            'Keep financial and operational authority with users',
          ],
          illustrationSrc: '/illustrations/product_platform.png',
        },
        {
          title: 'Implement with less disruption',
          copy: 'A phased rollout focuses first on dependable master data and the workflows that create the greatest operational value.',
          items: [
            'Discover and map the current state',
            'Agree scope, roles and data ownership',
            'Configure, migrate and validate',
            'Train, launch and support',
          ],
          illustrationSrc: '/illustrations/field_service.png',
        },
      ]}
    />
  );
}
