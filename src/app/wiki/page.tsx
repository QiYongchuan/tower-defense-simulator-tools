import type { Metadata } from 'next';
import { getGameConfig, getItems, getItemsByCategory } from '@/lib/data';
import { generateSEOMetadata, generateFAQSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';

const config = getGameConfig();
const items = getItems();
const categories = Array.from(new Set(items.map((item) => item.category)));

export const metadata: Metadata = generateSEOMetadata({
  title: 'Tower Defense Simulator Wiki',
  description: 'Wiki for Tower Defense Simulator towers, categories, and abilities. Browse all units and learn their roles.',
  path: '/wiki',
});

export default function WikiPage() {
  const faqSchema = generateFAQSchema([
    {
      question: 'How many towers are in Tower Defense Simulator?',
      answer: 'Tower Defense Simulator features dozens of towers across categories like Offense, Support, and Economy.',
    },
    {
      question: 'What are the tower categories?',
      answer: 'Towers are generally classified as Offense, Support, or Economy based on their primary role.',
    },
  ]);

  return (
    <>
      <JsonLd data={faqSchema} />
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
            {config.game.name} Wiki
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Browse towers by category. Last updated: {config.game.lastUpdated}.
          </p>
        </div>

        {categories.map((category) => {
          const categoryItems = getItemsByCategory(category);
          return (
            <section key={category} className="mb-12">
              <h2 className="text-2xl font-bold mb-4">{category} Towers</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {categoryItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-blue-400 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold">{item.name}</h3>
                      {item.rarity && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800">
                          {item.rarity}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{item.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
