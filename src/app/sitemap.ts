import { MetadataRoute } from 'next';
import { getGameConfig } from '@/lib/data';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const config = getGameConfig();

  return config.routes.map((route) => ({
    url: `${config.seo.baseUrl}${route.path === '/' ? '' : route.path}/`,
    lastModified: config.game.lastUpdated,
    changeFrequency: route.path === '/codes' || route.path === '/updates' ? 'daily' : 'weekly',
    priority: Number(route.priority),
  }));
}
