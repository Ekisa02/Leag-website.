import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';
import { AnalyticsCharts } from '@/components/features/AnalyticsCharts';
import { useAuthStore } from '@/store/auth.store';
import { useScanStore } from '@/store/scan.store';
import { scanDbService } from '@/services/scan.service';

export const AnalyticsPage: React.FC = () => {
  const { user } = useAuthStore();
  const { scans, setScans } = useScanStore();

  useEffect(() => {
    if (!user) return;
    const unsub = scanDbService.subscribeToUserScans(user.uid, setScans);
    return () => unsub();
  }, [user]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[var(--color-earth-pale)] flex items-center justify-center">
          <BarChart3 size={20} className="text-[var(--color-leaf)]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] font-poppins">Farm Analytics</h1>
          <p className="text-sm text-[var(--color-text-muted)]">Insights and trends from your scan data</p>
        </div>
      </div>
      <AnalyticsCharts scans={scans} />
    </motion.div>
  );
};
