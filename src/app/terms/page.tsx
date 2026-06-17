import type { Metadata } from 'next';
import { getGameConfig } from '@/lib/data';
import { generateSEOMetadata } from '@/lib/seo';

const config = getGameConfig();

export const metadata: Metadata = generateSEOMetadata({
  title: 'Terms of Service',
  description: 'Terms of service for using this fan-made Tower Defense Simulator companion site.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">Terms of Service</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        By using {config.game.name} Guide & Tools, you agree to these terms.
      </p>

      <h2 className="text-xl font-bold mb-2">Fan-Made Site</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        This is a fan-made companion site and is not affiliated with Roblox Corporation or {config.game.developer}.
      </p>

      <h2 className="text-xl font-bold mb-2">Use at Your Own Risk</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        All information, including codes and tier lists, is provided for informational purposes. We do our best to keep content accurate and up to date, but we cannot guarantee it.
      </p>

      <h2 className="text-xl font-bold mb-2">Intellectual Property</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        {config.game.name}, its logos, characters, and related assets are trademarks or registered trademarks of their respective owners.
      </p>

      <h2 className="text-xl font-bold mb-2">Changes</h2>
      <p className="text-gray-600 dark:text-gray-400">
        We may update these terms at any time. Continued use of the site after changes means you accept the updated terms.
      </p>
    </div>
  );
}
