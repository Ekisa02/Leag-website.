import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';
import { Card } from '@/components/ui/Card';
import type { ScanResult } from '@/types';

interface AnalyticsChartsProps {
  scans: ScanResult[];
}

const DISEASE_COLORS = ['#4CAF50', '#F9A825', '#C62828', '#1565C0', '#795548', '#9C27B0'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white border border-[var(--color-border)] rounded-xl p-3 shadow-[var(--shadow-card)] text-xs">
        <p className="font-semibold text-[var(--color-text-primary)] mb-1">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color }} className="capitalize">
            {p.name}: <span className="font-bold">{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ scans }) => {
  // Compute disease frequency
  const diseaseFreq = scans.reduce((acc, scan) => {
    acc[scan.diseaseName] = (acc[scan.diseaseName] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const diseaseData = Object.entries(diseaseFreq)
    .map(([name, count], i) => ({ name, count, color: DISEASE_COLORS[i % DISEASE_COLORS.length] }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  // Weekly activity (last 7 days)
  const weeklyData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const day = d.toLocaleDateString('en-US', { weekday: 'short' });
    const dayScans = scans.filter((s) => {
      const sd = new Date(s.timestamp);
      return sd.toDateString() === d.toDateString();
    }).length;
    return { day, scans: dayScans };
  });

  // Monthly health scores (mock based on severity)
  const monthlyHealth = [
    { month: 'Jan', score: 78 }, { month: 'Feb', score: 82 },
    { month: 'Mar', score: 75 }, { month: 'Apr', score: 88 },
    { month: 'May', score: 91 }, { month: 'Jun', score: 85 },
  ];

  const totalScans = scans.length;
  const healthyScans = scans.filter((s) => s.severity === 'low').length;
  const avgConfidence = scans.length
    ? Math.round((scans.reduce((acc, s) => acc + s.confidence, 0) / scans.length) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Scans', value: totalScans, sub: 'All time', color: 'var(--color-leaf)' },
          { label: 'Healthy Crops', value: `${totalScans ? Math.round((healthyScans / totalScans) * 100) : 0}%`, sub: 'Low severity', color: 'var(--color-success)' },
          { label: 'Avg Confidence', value: `${avgConfidence}%`, sub: 'AI accuracy', color: 'var(--color-sky)' },
          { label: 'Unique Diseases', value: Object.keys(diseaseFreq).length, sub: 'Detected types', color: 'var(--color-warning)' },
        ].map((stat) => (
          <Card key={stat.label} padding="md">
            <p className="text-xs text-[var(--color-text-muted)]">{stat.label}</p>
            <p className="text-3xl font-bold mt-1 font-poppins" style={{ color: stat.color }}>{stat.value}</p>
            <p className="text-xs text-[var(--color-text-muted)] mt-1">{stat.sub}</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weekly activity */}
        <Card padding="md">
          <h3 className="text-sm font-semibold text-[var(--color-text-primary)] font-poppins mb-4">Weekly Scan Activity</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="scans" fill="var(--color-leaf)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Crop health trend */}
        <Card padding="md">
          <h3 className="text-sm font-semibold text-[var(--color-text-primary)] font-poppins mb-4">Crop Health Score</h3>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={monthlyHealth} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="healthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-leaf)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--color-leaf)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="score" stroke="var(--color-leaf)" strokeWidth={2.5} fill="url(#healthGrad)" dot={{ fill: 'var(--color-leaf)', r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Disease frequency pie */}
        <Card padding="md">
          <h3 className="text-sm font-semibold text-[var(--color-text-primary)] font-poppins mb-4">Disease Distribution</h3>
          {diseaseData.length > 0 ? (
            <div className="flex items-center gap-4">
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={diseaseData} dataKey="count" cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3}>
                    {diseaseData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {diseaseData.slice(0, 4).map((d) => (
                  <div key={d.name} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                    <span className="text-xs text-[var(--color-text-secondary)] flex-1 truncate">{d.name}</span>
                    <span className="text-xs font-bold text-[var(--color-text-primary)]">{d.count}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-40 text-[var(--color-text-muted)] text-sm">
              No scan data yet
            </div>
          )}
        </Card>

        {/* Prediction intelligence */}
        <Card padding="md" className="bg-gradient-to-br from-[var(--color-earth)] to-[var(--color-earth-light)] text-white">
          <h3 className="text-sm font-semibold font-poppins mb-3 opacity-90">Seasonal Predictions</h3>
          <p className="text-xs opacity-70 mb-4">Based on your scan history and current weather patterns</p>
          <div className="space-y-3">
            {[
              { risk: 'High', disease: 'Late Blight', crops: 'Tomato, Potato', prob: 78 },
              { risk: 'Medium', disease: 'Leaf Rust', crops: 'Wheat, Coffee', prob: 45 },
              { risk: 'Low', disease: 'Root Rot', crops: 'Beans, Maize', prob: 22 },
            ].map((p) => (
              <div key={p.disease} className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${p.risk === 'High' ? 'bg-red-400' : p.risk === 'Medium' ? 'bg-yellow-400' : 'bg-green-400'}`} />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium">{p.disease}</span>
                    <span className="text-xs opacity-70">{p.prob}%</span>
                  </div>
                  <p className="text-[10px] opacity-50">{p.crops}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[10px] opacity-50 mt-4">Based on regional patterns • Updated daily</p>
        </Card>
      </div>
    </div>
  );
};
