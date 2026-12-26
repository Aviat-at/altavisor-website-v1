import type { MetadataRoute } from 'next';
import { siteUrl } from '@/config/brand';
export default function sitemap():MetadataRoute.Sitemap{const routes=['','/product','/solutions','/industries','/industries/printing','/industries/construction','/industries/manufacturing','/industries/hvac','/industries/field-service','/ai','/pricing','/resources','/about','/contact','/privacy'];return routes.map(route=>({url:new URL(route || '/', siteUrl).href,lastModified:new Date(),changeFrequency:route===''?'weekly':'monthly',priority:route===''?1:.8}))}
