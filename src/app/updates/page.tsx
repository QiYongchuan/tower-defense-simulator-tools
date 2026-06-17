import type { Metadata } from 'next';
import { getGameConfig } from '@/lib/data';
import { generateSEOMetadata } from '@/lib/seo';

const config = getGameConfig();

export const metadata: Metadata = generateSEOMetadata({
  title: 'Tower Defense Simulator Updates',
  description: 'Latest Tower Defense Simulator updates, patch notes, and new tower releases.',
  path: '/updates',
});

const updates = [
  {
    version: 'v1.84.0',
    date: '2026-01-28',
    title: 'Shock and Awe Update',
    notes: ['Added Tesla tower', 'Major rebalancing across multiple towers', 'New skins and crates'],
  },
  {
    version: 'v1.84.1',
    date: '2026-01-28',
    title: 'Hotfix',
    notes: ['Bug fixes and stability improvements'],
  },
  {
    version: 'v1.84.1a',
    date: '2026-02-09',
    title: 'Minor Update',
    notes: ['Balance tweaks', 'UI improvements'],
  },
  {
    version: 'v1.84.2',
    date: '2026-02-11',
    title: 'Patch',
    notes: ['Additional bug fixes', 'Economy adjustments'],
  },
];

export default function UpdatesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
          {config.game.name} Updates
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Latest patch notes and update history.
        </p>
      </div>

      <div className="space-y-6">
        {updates.map((update) => (
          <article
            key={update.version}
            className="p-6 rounded-xl border border-gray-200 dark:border-gray-800"
          >
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-sm font-semibold">
                {update.version}
              </span>
              <span className="text-gray-500 text-sm">{update.date}</span>
            </div>
            <h2 className="text-xl font-bold mb-2">{update.title}</h2>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
              {update.notes.map((note, index) => (
                <li key={index}>{note}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
