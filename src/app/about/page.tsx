import type { Metadata } from 'next';
import { getGameConfig } from '@/lib/data';
import { generateSEOMetadata } from '@/lib/seo';

const config = getGameConfig();

export const metadata: Metadata = generateSEOMetadata({
  title: 'About',
  description: `About ${config.game.name} Guide & Tools — a fan-made companion site.`,
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">About</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        {config.game.name} Guide & Tools is a fan-made companion site for the popular Roblox game {config.game.name}, developed by {config.game.developer}.
      </p>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        We provide free tools and guides including a DPS calculator, active codes list, tier list, and wiki to help players improve their gameplay.
      </p>
      <p className="text-gray-600 dark:text-gray-400">
        This site is not affiliated with, endorsed by, or connected to Roblox Corporation or {config.game.developer}.
      </p>
    </div>
  );
}
