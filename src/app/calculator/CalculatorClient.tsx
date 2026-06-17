'use client';

import { useState, useMemo } from 'react';
import CALCULATOR_DATA from '@/data/calculator-damage.json';

interface Buff {
  id: string;
  name: string;
  damageMultiplier: number;
  fireRateMultiplier: number;
  rangeMultiplier: number;
}

const BUFFS: Buff[] = CALCULATOR_DATA.buffs;

export default function CalculatorClient() {
  const [damage, setDamage] = useState(CALCULATOR_DATA.defaultValues.damage);
  const [fireRate, setFireRate] = useState(CALCULATOR_DATA.defaultValues.fireRate);
  const [range, setRange] = useState(CALCULATOR_DATA.defaultValues.range);
  const [cost, setCost] = useState(CALCULATOR_DATA.defaultValues.cost);
  const [enemyDefense, setEnemyDefense] = useState(0);
  const [selectedBuffId, setSelectedBuffId] = useState(BUFFS[0].id);

  const selectedBuff = BUFFS.find((b) => b.id === selectedBuffId) || BUFFS[0];

  const result = useMemo(() => {
    const effectiveDamage = Math.max(1, damage * selectedBuff.damageMultiplier - enemyDefense);
    const effectiveFireRate = fireRate * selectedBuff.fireRateMultiplier;
    const dps = effectiveFireRate > 0 ? effectiveDamage / effectiveFireRate : 0;
    const costEfficiency = cost > 0 ? dps / cost : 0;
    const effectiveRange = range * selectedBuff.rangeMultiplier;

    return {
      dps,
      costEfficiency,
      effectiveRange,
      effectiveDamage,
      effectiveFireRate,
    };
  }, [damage, fireRate, range, cost, enemyDefense, selectedBuff]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
          Tower Defense Simulator DPS Calculator
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calculate DPS, cost efficiency, and buff combinations. Updated {CALCULATOR_DATA.lastUpdated}.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Damage per Hit</label>
            <input
              type="number"
              value={damage}
              onChange={(e) => setDamage(Number(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Fire Rate (seconds per shot)</label>
            <input
              type="number"
              step="0.1"
              value={fireRate}
              onChange={(e) => setFireRate(Number(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Range</label>
            <input
              type="number"
              value={range}
              onChange={(e) => setRange(Number(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Cost</label>
            <input
              type="number"
              value={cost}
              onChange={(e) => setCost(Number(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Enemy Defense</label>
            <select
              value={enemyDefense}
              onChange={(e) => setEnemyDefense(Number(e.target.value))}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900"
            >
              {CALCULATOR_DATA.enemyDefenseOptions.map((def) => (
                <option key={def} value={def}>{def} defense</option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800">
            <h2 className="text-lg font-semibold mb-4">Buff Combination</h2>
            <div className="space-y-2">
              {BUFFS.map((buff) => (
                <button
                  key={buff.id}
                  onClick={() => setSelectedBuffId(buff.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                    selectedBuffId === buff.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30'
                      : 'border-gray-200 dark:border-gray-800 hover:border-blue-300'
                  }`}
                >
                  <div className="font-medium">{buff.name}</div>
                  <div className="text-xs text-gray-500">
                    DMG ×{buff.damageMultiplier.toFixed(2)} · Speed ×{(1 / buff.fireRateMultiplier).toFixed(2)} · Range ×{buff.rangeMultiplier.toFixed(2)}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border">
            <h2 className="text-lg font-semibold mb-4">Result</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-white/60 dark:bg-gray-900/60">
                <div className="text-xs text-gray-500">DPS</div>
                <div className="text-2xl font-black text-blue-600">{result.dps.toFixed(1)}</div>
              </div>
              <div className="p-3 rounded-lg bg-white/60 dark:bg-gray-900/60">
                <div className="text-xs text-gray-500">DPS / Cost</div>
                <div className="text-2xl font-black text-purple-600">{result.costEfficiency.toFixed(4)}</div>
              </div>
              <div className="p-3 rounded-lg bg-white/60 dark:bg-gray-900/60">
                <div className="text-xs text-gray-500">Effective Range</div>
                <div className="text-2xl font-black">{result.effectiveRange.toFixed(1)}</div>
              </div>
              <div className="p-3 rounded-lg bg-white/60 dark:bg-gray-900/60">
                <div className="text-xs text-gray-500">Effective Damage</div>
                <div className="text-2xl font-black">{result.effectiveDamage.toFixed(1)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
        <h2 className="text-xl font-bold mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold mb-1">How accurate is the DPS Calculator?</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              The calculator uses your inputs and standard buff multipliers. In-game values may vary by tower level and hidden modifiers.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Is the calculator free?</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Yes, completely free. No login required.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
