import type { Metadata } from 'next';
import { getGameConfig } from '@/lib/data';
import { generateSEOMetadata, generateFAQSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';

const config = getGameConfig();

export const metadata: Metadata = generateSEOMetadata({
  title: 'Tower Defense Simulator Beginner Guide',
  description: 'Learn the basics of Tower Defense Simulator: best starter towers, economy tips, and how to survive early waves.',
  path: '/beginner-guide',
});

export default function BeginnerGuidePage() {
  const faqSchema = generateFAQSchema([
    {
      question: 'What towers should beginners use?',
      answer: 'Start with cost-efficient towers like Shotgunner, Ace Pilot, and Golden Scout. Add a Farm early to build economy.',
    },
    {
      question: 'How do I earn more cash in TDS?',
      answer: 'Place Farms as early as possible and upgrade them before spending on extra damage towers.',
    },
  ]);

  return (
    <>
      <JsonLd data={faqSchema} />
      <article className="max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
          {config.game.name} Beginner Guide
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Everything you need to know to get started in {config.game.name}.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">1. Understand Your Towers</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            Towers in TDS fall into three main roles: Offense, Support, and Economy. A balanced team usually needs all three.
          </p>
          <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
            <li><strong>Offense:</strong> Deals damage to enemies (Accelerator, Ranger, Shotgunner).</li>
            <li><strong>Support:</strong> Buffs other towers (Commander, DJ Booth, Medic).</li>
            <li><strong>Economy:</strong> Generates cash (Farm).</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">2. Build Economy First</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            Place Farms early and upgrade them before spamming damage towers. A strong economy lets you afford late-game towers like Accelerator and Engineer.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">3. Use Support Wisely</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            Commander and DJ Booth multiply the power of your DPS towers. Place them where they cover your main damage dealers.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-3">4. Check Enemy Types</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-3">
            Some enemies fly, some are hidden, and some are lead. Make sure your team has detection for all types before the late waves.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-3">5. Redeem Codes</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Check our <a href="/codes" className="text-blue-600 hover:underline">codes page</a> for free skins, coins, and crates to boost your early progress.
          </p>
        </section>
      </article>
    </>
  );
}
