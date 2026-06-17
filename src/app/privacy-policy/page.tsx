import type { Metadata } from 'next';
import { getGameConfig } from '@/lib/data';
import { generateSEOMetadata } from '@/lib/seo';

const config = getGameConfig();

export const metadata: Metadata = generateSEOMetadata({
  title: 'Privacy Policy',
  description: 'Privacy policy for this fan-made Tower Defense Simulator companion site.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">Privacy Policy</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        This Privacy Policy explains how {config.game.name} Guide & Tools handles information.
      </p>

      <h2 className="text-xl font-bold mb-2">Information We Collect</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        We do not collect personal information directly. We may use standard analytics tools to understand site traffic and usage patterns.
      </p>

      <h2 className="text-xl font-bold mb-2">Cookies</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        We may use cookies for analytics and site functionality. You can disable cookies in your browser settings.
      </p>

      <h2 className="text-xl font-bold mb-2">Third-Party Links</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-4">
        Our site may contain links to third-party websites such as Roblox or YouTube. We are not responsible for their privacy practices.
      </p>

      <h2 className="text-xl font-bold mb-2">Changes</h2>
      <p className="text-gray-600 dark:text-gray-400">
        We may update this Privacy Policy from time to time. Please check this page periodically for changes.
      </p>
    </div>
  );
}
