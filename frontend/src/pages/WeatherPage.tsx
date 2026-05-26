import React from 'react';
import { motion } from 'framer-motion';
import { CloudSun } from 'lucide-react';
import { WeatherWidget } from '@/components/features/WeatherWidget';
import { Card } from '@/components/ui/Card';

const farmingTips = [
  { icon: '🌱', title: 'Planting Conditions', status: 'Favorable', desc: 'Soil moisture and temperature are ideal for seeding maize and beans this week.' },
  { icon: '💧', title: 'Irrigation Advisory', status: 'Low Need', desc: 'Recent humidity levels reduce irrigation frequency. Monitor soil daily.' },
  { icon: '🌿', title: 'Pest Pressure', status: 'Moderate', desc: 'Warm nights increase aphid activity. Inspect brassicas and legumes closely.' },
  { icon: '🌾', title: 'Harvest Window', status: 'Upcoming', desc: 'Dry spell forecasted Thursday–Friday. Ideal window for harvest or drying.' },
];

const statusColors: Record<string, string> = {
  'Favorable': 'text-green-600 bg-green-50',
  'Low Need': 'text-blue-600 bg-blue-50',
  'Moderate': 'text-amber-600 bg-amber-50',
  'Upcoming': 'text-purple-600 bg-purple-50',
};

export const WeatherPage: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="space-y-6"
  >
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-[var(--color-earth-pale)] flex items-center justify-center">
        <CloudSun size={20} className="text-[var(--color-leaf)]" />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] font-poppins">Weather Intelligence</h1>
        <p className="text-sm text-[var(--color-text-muted)]">Hyperlocal forecasts tailored for your farm</p>
      </div>
    </div>

    <WeatherWidget />

    {/* Farming advisories */}
    <div>
      <h2 className="text-sm font-semibold text-[var(--color-text-primary)] font-poppins mb-3">Farming Advisories</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {farmingTips.map((tip, i) => (
          <motion.div
            key={tip.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <Card padding="md" hover>
              <div className="flex items-start gap-3">
                <span className="text-2xl">{tip.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="text-sm font-semibold text-[var(--color-text-primary)]">{tip.title}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[tip.status] || ''}`}>
                      {tip.status}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">{tip.desc}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>

    {/* Climate almanac */}
    <Card padding="md" className="gradient-earth text-white">
      <h2 className="font-semibold font-poppins mb-3 text-sm opacity-90">Climate-Smart Planting Calendar</h2>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {[
          { m: 'Mar', score: 92, label: 'Long Rains' },
          { m: 'Apr', score: 88, label: 'Long Rains' },
          { m: 'May', score: 75, label: 'Long Rains' },
          { m: 'Oct', score: 85, label: 'Short Rains' },
          { m: 'Nov', score: 90, label: 'Short Rains' },
          { m: 'Dec', score: 70, label: 'Short Rains' },
        ].map((month) => (
          <div key={month.m} className="text-center p-2 rounded-xl bg-white/10">
            <p className="text-xs font-bold">{month.m}</p>
            <div className="w-8 h-8 rounded-full border-2 border-white/30 flex items-center justify-center mx-auto my-1.5">
              <span className="text-[10px] font-bold">{month.score}</span>
            </div>
            <p className="text-[9px] opacity-60 leading-tight">{month.label}</p>
          </div>
        ))}
      </div>
      <p className="text-[10px] opacity-50 mt-3">Planting score (0–100) based on historical rainfall and temperature data for East Africa.</p>
    </Card>
  </motion.div>
);
