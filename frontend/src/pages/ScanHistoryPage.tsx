import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, Search, Filter, Leaf, Calendar, ChevronDown, X } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge, SeverityBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuthStore } from '@/store/auth.store';
import { useScanStore } from '@/store/scan.store';
import { scanDbService } from '@/services/scan.service';
import type { ScanResult } from '@/types';

const timeAgo = (date: Date | string): string => {
  const d = new Date(date);
  const now = new Date();
  const diff = Math.floor((now.getTime() - d.getTime()) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
};

const ScanCard: React.FC<{ scan: ScanResult; expanded: boolean; onToggle: () => void }> = ({ scan, expanded, onToggle }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-soft)] overflow-hidden border border-transparent hover:border-[var(--color-border)] transition-colors"
  >
    <div
      className="flex items-center gap-4 p-4 cursor-pointer hover:bg-[var(--color-fog)] transition-colors"
      onClick={onToggle}
    >
      {/* Thumbnail */}
      <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-[var(--color-earth-pale)]">
        {scan.imageBase64 ? (
          <img src={scan.imageBase64} alt="Leaf" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Leaf size={22} className="text-[var(--color-leaf-light)]" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start gap-2 flex-wrap">
          <p className="font-semibold text-sm text-[var(--color-text-primary)]">{scan.diseaseName}</p>
          <SeverityBadge severity={scan.severity} />
        </div>
        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{scan.cropType}</p>
        <div className="flex items-center gap-3 mt-1.5">
          <span className="text-xs text-[var(--color-text-muted)] flex items-center gap-1">
            <Calendar size={10} />
            {timeAgo(scan.timestamp)}
          </span>
          <span className="text-xs font-medium text-[var(--color-leaf)]">
            {Math.round(scan.confidence * 100)}% confidence
          </span>
        </div>
      </div>

      <motion.div animate={{ rotate: expanded ? 180 : 0 }} className="text-[var(--color-text-muted)] shrink-0">
        <ChevronDown size={16} />
      </motion.div>
    </div>

    <AnimatePresence>
      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="overflow-hidden"
        >
          <div className="px-4 pb-4 space-y-3 border-t border-[var(--color-border)] pt-3">
            {/* Confidence bar */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-[var(--color-text-muted)]">Confidence Score</span>
                <span className="text-xs font-bold text-[var(--color-text-primary)]">{Math.round(scan.confidence * 100)}%</span>
              </div>
              <div className="h-1.5 bg-[var(--color-fog)] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${scan.confidence * 100}%` }}
                  transition={{ duration: 0.6 }}
                  className="h-full gradient-leaf rounded-full"
                />
              </div>
            </div>

            {/* Treatment */}
            <div className="p-3 rounded-xl bg-[var(--color-earth-pale)]">
              <p className="text-xs font-semibold text-[var(--color-earth)] mb-1">Treatment Recommendation</p>
              <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">{scan.recommendation}</p>
            </div>

            {/* Preventive actions */}
            {scan.preventiveActions?.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-[var(--color-text-muted)] mb-2">Preventive Actions</p>
                <ul className="space-y-1.5">
                  {scan.preventiveActions.slice(0, 3).map((action, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-[var(--color-text-secondary)]">
                      <span className="w-4 h-4 rounded-full bg-[var(--color-earth-pale)] text-[var(--color-leaf-dark)] flex items-center justify-center shrink-0 font-bold text-[10px]">{i + 1}</span>
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

export const ScanHistoryPage: React.FC = () => {
  const { user } = useAuthStore();
  const { scans, setScans, isLoading, setLoading } = useScanStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const unsub = scanDbService.subscribeToUserScans(
      user.uid,
      (data) => { setScans(data); setLoading(false); },
      () => setLoading(false)
    );
    return () => unsub();
  }, [user]);

  const filtered = scans.filter((s) => {
    const matchSearch = !search ||
      s.diseaseName.toLowerCase().includes(search.toLowerCase()) ||
      s.cropType.toLowerCase().includes(search.toLowerCase());
    const matchSeverity = filterSeverity === 'all' || s.severity === filterSeverity;
    return matchSearch && matchSeverity;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[var(--color-earth-pale)] flex items-center justify-center">
          <History size={20} className="text-[var(--color-leaf)]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] font-poppins">Scan History</h1>
          <p className="text-sm text-[var(--color-text-muted)]">{scans.length} total scans recorded</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <Input
            placeholder="Search by disease or crop..."
            leftIcon={<Search size={15} />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            rightIcon={search ? (
              <button onClick={() => setSearch('')}><X size={14} /></button>
            ) : undefined}
          />
        </div>
        <div className="flex gap-2">
          {['all', 'low', 'medium', 'high'].map((s) => (
            <Button
              key={s}
              size="sm"
              variant={filterSeverity === s ? 'primary' : 'secondary'}
              onClick={() => setFilterSeverity(s)}
              className="capitalize"
            >
              {s === 'all' ? 'All' : s}
            </Button>
          ))}
        </div>
      </div>

      {/* List */}
      {isLoading ? (
        <div className="flex justify-center py-16">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-2 border-[var(--color-border)] border-t-[var(--color-leaf)] rounded-full animate-spin" />
            <p className="text-sm text-[var(--color-text-muted)]">Loading your scan history...</p>
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-[var(--color-earth-pale)] flex items-center justify-center mb-4">
            <Leaf size={28} className="text-[var(--color-leaf-light)]" />
          </div>
          <p className="font-semibold text-[var(--color-text-primary)]">
            {search || filterSeverity !== 'all' ? 'No results found' : 'No scans yet'}
          </p>
          <p className="text-sm text-[var(--color-text-muted)] mt-1 max-w-xs">
            {search || filterSeverity !== 'all'
              ? 'Try adjusting your filters or search query.'
              : 'Start scanning your crops to build your disease history.'}
          </p>
        </motion.div>
      ) : (
        <div className="space-y-3">
          {filtered.map((scan) => (
            <ScanCard
              key={scan.id}
              scan={scan}
              expanded={expandedId === scan.id}
              onToggle={() => setExpandedId(expandedId === scan.id ? null : scan.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
