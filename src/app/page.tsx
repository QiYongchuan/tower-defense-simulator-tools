import type { Metadata } from 'next';
import Link from 'next/link';
import { getGameConfig, getItems } from '@/lib/data';
import { generateSEOMetadata, generateFAQSchema, generateVideoGameSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';

const config = getGameConfig();
const items = getItems();

export const metadata: Metadata = generateSEOMetadata({
  title: config.seo.siteTitle,
  description: config.seo.siteDescription,
  path: '/',
});

export default function HomePage() {
  const faqSchema = generateFAQSchema([
    {
      question: `What is ${config.game.name}?`,
      answer: `${config.game.name} is a popular Roblox tower defense game by ${config.game.developer} with over ${config.stats.visits} visits. Players place towers to defend against waves of enemies.`,
    },
    {
      question: 'What tools does this site offer?',
      answer: 'We offer a DPS calculator, active codes list, tier list, wiki, and beginner guides — all updated regularly.',
    },
  ]);

  const videoGameSchema = generateVideoGameSchema();

  return (
    <>
      <JsonLd data={[faqSchema, videoGameSchema]} />
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Hero */}
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            {config.game.name}
            <span className="block text-blue-600 text-2xl md:text-3xl mt-2">Guide & Tools</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8">
            {config.seo.siteDescription}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/calculator"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              DPS Calculator
            </Link>
            <Link
              href="/codes"
              className="px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              Active Codes
            </Link>
            <Link
              href="/tier-list"
              className="px-6 py-3 bg-gray-100 dark:bg-gray-800 rounded-lg font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              Tier List
            </Link>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { label: 'Visits', value: config.stats.visits },
            { label: 'Favorites', value: config.stats.favorites },
            { label: 'Online Now', value: config.stats.onlineNow },
            { label: 'Current Version', value: config.game.currentVersion },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 text-center"
            >
              <div className="text-sm text-gray-500 mb-1">{stat.label}</div>
              <div className="text-xl font-bold">{stat.value}</div>
            </div>
          ))}
        </section>

        {/* Quick Links */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Popular Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/calculator"
              className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-blue-400 transition-colors group"
            >
              <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-600">DPS Calculator</h3>
              <p className="text-gray-600 dark:text-gray-400">Calculate tower DPS, cost efficiency, and buff combinations.</p>
            </Link>
            <Link
              href="/codes"
              className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-blue-400 transition-colors group"
            >
              <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-600">Codes</h3>
              <p className="text-gray-600 dark:text-gray-400">Active and expired codes for free rewards.</p>
            </Link>
            <Link
              href="/tier-list"
              className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-blue-400 transition-colors group"
            >
              <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-600">Tier List</h3>
              <p className="text-gray-600 dark:text-gray-400">Community-ranked best towers for every mode.</p>
            </Link>
          </div>
        </section>

        {/* Featured Towers */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Featured Towers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.slice(0, 6).map((item) => (
              <Link
                key={item.id}
                href={`/wiki/${item.slug}`}
                className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-blue-400 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">{item.name}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800">{item.category}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{item.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
