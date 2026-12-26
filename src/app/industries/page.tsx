import type { Metadata } from 'next';
import MarketingPage from '@/components/MarketingPage';

export const metadata: Metadata = {
  title: 'Industries',
  description:
    'ERP solutions for printing, construction, manufacturing, HVAC and field-service businesses.',
  alternates: { canonical: '/industries' },
};

export default function Page() {
  return (
    <MarketingPage
      eyebrow="Industries"
      title="Designed for businesses where work happens beyond a desk."
      intro="TernOak is built around the connective tissue of operational businesses: customers, suppliers, priced work, materials, jobs, production evidence, costs and financial outcomes. Industry implementation adapts those foundations to the language and responsibilities of each company."
      illustrationSrc="/illustrations/hero_erp.webp"
      sections={[
        {
          title: 'Printing & signage',
          copy: 'Use printing-specific pricing models for used area, off-cut and minimum charges, then connect the quoted work to production, actual consumption, add-ons and margin.',
          items: [
            'Flex and digital printing price calculations',
            'Material, ink, machine, labour and waste costing',
            'Production routing, dependencies and operator records',
          ],
          illustrationSrc: '/illustrations/printing.webp',
        },
        {
          title: 'Construction',
          copy: 'Connect customer and contractor records with quotations, jobs, purchasing, cost capture, invoicing and profitability.',
          items: [
            'Support estimate-to-job continuity',
            'Keep supplier purchases closer to active work',
            'Review estimated and actual job outcomes',
          ],
          illustrationSrc: '/illustrations/construction.webp',
        },
        {
          title: 'Manufacturing',
          copy: 'Connect products, suppliers, purchase operations, production jobs, operator records and actual costs.',
          items: [
            'Structure product and service data',
            'Capture production output against jobs',
            'Understand cost and margin by work order',
          ],
          illustrationSrc: '/illustrations/manufacturing.webp',
        },
        {
          title: 'HVAC',
          copy: 'Connect customer history, quoted services, technician work, purchased parts, completion, billing and payment.',
          items: [
            'Reduce office re-entry',
            'Preserve service and commercial context',
            'Move completed work toward invoice readiness',
          ],
          illustrationSrc: '/illustrations/hvac.webp',
        },
        {
          title: 'Field service',
          copy: 'Give office and field teams a consistent record of customer work, priced services, completion evidence, cost and billing status.',
          items: [
            'Clarify the work assigned',
            'Keep updates with the job',
            'Improve the completion-to-invoice handoff',
          ],
          illustrationSrc: '/illustrations/field_service.webp',
        },
        {
          title: 'Plumbing & electrical contractors',
          copy: 'Use the field-service foundation for customer work, service items, job costing, supplier purchasing and invoicing while requirements are confirmed during discovery.',
          items: [
            'Field technician job dispatch',
            'Parts and equipment tracking',
            'Service completion evidence and billing',
          ],
          illustrationSrc: '/illustrations/plumbing.webp',
        },
        {
          title: 'Other operational services',
          copy: 'TernOak may suit other service businesses that manage repeatable customer work, purchased inputs, job-level costs and financial follow-through. Fit is confirmed through process discovery.',
          items: [
            'Master data continuity across teams',
            'Role-based permissions and access',
            'Managed deployment per company',
          ],
          illustrationSrc: '/illustrations/product_platform.webp',
        },
      ]}
    />
  );
}
