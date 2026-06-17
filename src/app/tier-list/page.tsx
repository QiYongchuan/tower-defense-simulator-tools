import type { Metadata } from 'next';
import tierListData from '@/data/tier-list.json';
import { getGameConfig } from '@/lib/data';
import { generateSEOMetadata, generateFAQSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';

const config = getGameConfig();

export const metadata: Metadata = generateSEOMetadata({
  title: 'Tower Defense Simulator Tier List (June 2026)',
  description: 'Community-ranked tier list of the best towers in Tower Defense Simulator. S-tier to C-tier with best builds and counters.',
  path: '/tier-list',
});

interface TierItem {
  id: string;
  name: string;
  tier: 'S' | 'A' | 'B' | 'C' | 'D';
  description: string;
  bestBuilds?: string[];
  counters?: string[];
  updatedDate: string;
}

const tiers: TierItem[] = tierListData as TierItem[];

const TIER_COLORS: Record<string, string> = {
  S: 'bg-red-500/20 text-red-400 border-red-500/40',
  A: 'bg-orange-500/20 text-orange-400 border-orange-500/40',
  B: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
  C: 'bg-green-500/20 text-green-400 border-green-500/40',
  D: 'bg-gray-500/20 text-gray-400 border-gray-500/40',
};

const TIER_ORDER = ['S', 'A', 'B', 'C', 'D'];

export default function TierListPage() {
  const faqSchema = generateFAQSchema([
    {
      question: 'What is the best tower in Tower Defense Simulator?',
      answer: 'Commander, Farm, Accelerator, Ranger, and Jester are consistently ranked S-tier due to their buffs, economy, or raw DPS.',
    },
    {
      question: 'Is this tier list updated?',
      answer: `Yes, the tier list is updated with each major patch. Last updated: ${config.game.lastUpdated}.`,
    },
  ]);

  return (
    <>
      <JsonLd data={faqSchema} />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            {config.game.name} Tier List
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Community-ranked best towers. Last updated: {config.game.lastUpdated}.
          </p>
        </div>

        <div className="space-y-8">
          {TIER_ORDER.map((tier) => {
            const tierTowers = tiers.filter((t) => t.tier === tier);
            if (tierTowers.length === 0) return null;

            return (
              <section key={tier}>
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className={`w-12 h-12 flex items-center justify-center text-2xl font-black rounded-lg border ${TIER_COLORS[tier]}`}
                  >
                    {tier}
                  </span>
                  <span className="text-gray-500">{tierTowers.length} towers</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tierTowers.map((tower) => (
                    <div
                      key={tower.id}
                      className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-blue-400 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold">{tower.name}</h3>
                        <span
                          className={`text-xs px-2 py-0.5 rounded border font-mono ${TIER_COLORS[tower.tier]}`}
                        >
                          {tower.tier}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{tower.description}</p>

                      {tower.bestBuilds && tower.bestBuilds.length > 0 && (
                        <div className="mb-2">
                          <span className="text-xs font-medium text-gray-500">Best Builds:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {tower.bestBuilds.map((build) => (
                              <span
                                key={build}
                                className="text-xs px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                              >
                                {build}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {tower.counters && tower.counters.length > 0 && (
                        <div>
                          <span className="text-xs font-medium text-gray-500">Weaknesses:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {tower.counters.map((counter) => (
                              <span
                                key={counter}
                                className="text-xs px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                              >
                                {counter}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
