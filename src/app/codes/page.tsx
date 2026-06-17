import type { Metadata } from 'next';
import codesData from '@/data/codes.json';
import { getGameConfig } from '@/lib/data';
import { generateSEOMetadata, generateFAQSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';

const config = getGameConfig();

export const metadata: Metadata = generateSEOMetadata({
  title: 'Tower Defense Simulator Codes (June 2026)',
  description: 'All active Tower Defense Simulator codes for free rewards. Updated daily with new skins, coins, and crates.',
  path: '/codes',
});

interface Code {
  code: string;
  reward: string;
  source: string;
  addedDate: string;
  status: 'active' | 'expired';
  isNew?: boolean;
}

const codes: Code[] = codesData as Code[];
const activeCodes = codes.filter((c) => c.status === 'active');
const expiredCodes = codes.filter((c) => c.status === 'expired');

export default function CodesPage() {
  const faqSchema = generateFAQSchema([
    {
      question: 'How do I redeem Tower Defense Simulator codes?',
      answer: 'Launch the game, click the Twitter/X button on the side of the screen, paste the code, and hit redeem. Codes are case-sensitive.',
    },
    {
      question: 'Where do new TDS codes come from?',
      answer: 'New codes are usually released by Paradoxum Games on their official X/Twitter account during updates and milestones.',
    },
  ]);

  return (
    <>
      <JsonLd data={faqSchema} />
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            {config.game.name} Codes
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Active and expired codes. Last updated: {config.game.lastUpdated}.
          </p>
        </div>

        {activeCodes.length > 0 && (
          <section className="mb-10">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
              Active Codes ({activeCodes.length})
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-800">
                    <th className="text-left py-3 px-4">Code</th>
                    <th className="text-left py-3 px-4">Reward</th>
                    <th className="text-left py-3 px-4 hidden sm:table-cell">Added</th>
                  </tr>
                </thead>
                <tbody>
                  {activeCodes.map((code) => (
                    <tr
                      key={code.code}
                      className="border-b border-gray-100 dark:border-gray-900 hover:bg-gray-50 dark:hover:bg-gray-900/50"
                    >
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <code className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 font-mono text-sm">
                            {code.code}
                          </code>
                          {code.isNew && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                              New
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">{code.reward}</td>
                      <td className="py-3 px-4 hidden sm:table-cell text-gray-500 text-sm">{code.addedDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">How to Redeem Codes</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-400">
            <li>Launch {config.game.name} in Roblox.</li>
            <li>Look for the Twitter/X button on the side of the screen.</li>
            <li>Click it to open the code redemption window.</li>
            <li>Copy and paste a code exactly as shown (codes are case-sensitive).</li>
            <li>Hit redeem and enjoy your reward.</li>
          </ol>
        </section>

        {expiredCodes.length > 0 && (
          <section>
            <h2 className="text-xl font-bold mb-4 text-gray-500">Expired Codes</h2>
            <div className="overflow-x-auto opacity-60">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-800">
                    <th className="text-left py-2 px-4">Code</th>
                    <th className="text-left py-2 px-4">Reward</th>
                  </tr>
                </thead>
                <tbody>
                  {expiredCodes.map((code) => (
                    <tr
                      key={code.code}
                      className="border-b border-gray-100 dark:border-gray-900"
                    >
                      <td className="py-2 px-4">
                        <code className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 font-mono text-sm line-through">
                          {code.code}
                        </code>
                      </td>
                      <td className="py-2 px-4">{code.reward}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
