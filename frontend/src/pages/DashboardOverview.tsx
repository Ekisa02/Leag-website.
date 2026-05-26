import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Scan, TrendingUp, AlertTriangle, CheckCircle, ArrowRight, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Badge, SeverityBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { WeatherWidget } from '@/components/features/WeatherWidget';
import { useAuthStore } from '@/store/auth.store';
import { useScanStore } from '@/store/scan.store';
import { scanDbService } from '@/services/scan.service';

const timeAgo = (date: Date | string): string => {
  const d = new Date(date);
  const now = new Date();
  const diff = Math.floor((now.getTime() - d.getTime()) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

export const DashboardOverview: React.FC = () => {
  const { user } = useAuthStore();
  const { scans, setScans } = useScanStore();
  const firstName = user?.displayName?.split(' ')[0] || 'Farmer';

  useEffect(() => {
    if (!user) return;
    const unsubscribe = scanDbService.subscribeToUserScans(user.uid, setScans);
    return () => unsubscribe();
  }, [user]);

  const recentScans = scans.slice(0, 5);
  const healthyCount = scans.filter((s) => s.severity === 'low').length;
  const warningCount = scans.filter((s) => s.severity === 'medium').length;
  const criticalCount = scans.filter((s) => s.severity === 'high').length;

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] font-poppins">
            Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, {firstName} 👋
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Here's your farm overview for today</p>
        </div>
        <Link to="/dashboard/detect">
          <Button leftIcon={<Scan size={16} />} size="sm">New Scan</Button>
        </Link>
      </motion.div>

      {/* Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Scans', value: scans.length, icon: <Scan size={18} />, color: 'var(--color-leaf)', bg: 'var(--color-earth-pale)' },
          { label: 'Healthy', value: healthyCount, icon: <CheckCircle size={18} />, color: 'var(--color-success)', bg: '#f0fdf4' },
          { label: 'Watch', value: warningCount, icon: <AlertTriangle size={18} />, color: 'var(--color-warning)', bg: '#fffbeb' },
          { label: 'Critical', value: criticalCount, icon: <TrendingUp size={18} />, color: 'var(--color-danger)', bg: '#fef2f2' },
        ].map((stat) => (
          <Card key={stat.label} padding="md">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: stat.bg, color: stat.color }}>
                {stat.icon}
              </div>
            </div>
            <p className="text-3xl font-bold font-poppins" style={{ color: stat.color }}>{stat.value}</p>
            <p className="text-xs text-[var(--color-text-muted)] mt-1">{stat.label}</p>
          </Card>
        ))}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent scans */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card padding="none">
            <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)]">
              <h2 className="font-semibold text-[var(--color-text-primary)] font-poppins text-sm">Recent Scans</h2>
              <Link to="/dashboard/history">
                <Button variant="ghost" size="sm" rightIcon={<ArrowRight size={14} />}>View all</Button>
              </Link>
            </div>
            {recentScans.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
                <div className="w-14 h-14 rounded-2xl bg-[var(--color-earth-pale)] flex items-center justify-center mb-3">
                  <Leaf size={24} className="text-[var(--color-leaf-light)]" />
                </div>
                <p className="font-medium text-[var(--color-text-primary)] text-sm">No scans yet</p>
                <p className="text-xs text-[var(--color-text-muted)] mt-1 mb-4">Upload a leaf photo to start detecting diseases</p>
                <Link to="/dashboard/detect">
                  <Button size="sm" leftIcon={<Scan size={14} />}>Start Scanning</Button>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-[var(--color-border)]">
                {recentScans.map((scan, i) => (
                  <motion.div
                    key={scan.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-4 p-4 hover:bg-[var(--color-fog)] transition-colors"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[var(--color-earth-pale)] flex items-center justify-center overflow-hidden shrink-0">
                      {scan.imageBase64 ? (
                        <img src={scan.imageBase64} alt="Leaf" className="w-full h-full object-cover rounded-xl" />
                      ) : (
                        <Leaf size={20} className="text-[var(--color-leaf-light)]" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-[var(--color-text-primary)] truncate">{scan.diseaseName}</p>
                      <p className="text-xs text-[var(--color-text-muted)]">{scan.cropType} · {timeAgo(scan.timestamp)}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs text-[var(--color-text-muted)]">{Math.round(scan.confidence * 100)}%</span>
                      <SeverityBadge severity={scan.severity} />
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>

        {/* Weather sidebar */}
        <motion.div variants={itemVariants}>
          <WeatherWidget compact />
        </motion.div>
      </div>

      {/* Quick actions */}
      <motion.div variants={itemVariants}>
        <h2 className="font-semibold text-[var(--color-text-primary)] font-poppins text-sm mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon: '🔍', label: 'Detect Disease', to: '/dashboard/detect', color: 'var(--color-leaf)' },
            { icon: '📊', label: 'View Analytics', to: '/dashboard/analytics', color: 'var(--color-sky)' },
            { icon: '🌦️', label: 'Weather Forecast', to: '/dashboard/weather', color: 'var(--color-soil)' },
            { icon: '📍', label: 'Find Agrovets', to: '/dashboard/agrovets', color: 'var(--color-warning)' },
          ].map((action) => (
            <Link key={action.label} to={action.to}>
              <motion.div
                whileHover={{ y: -3 }}
                className="bg-white rounded-[var(--radius-lg)] p-4 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] transition-all cursor-pointer text-center"
              >
                <div className="text-2xl mb-2">{action.icon}</div>
                <p className="text-xs font-medium text-[var(--color-text-secondary)]">{action.label}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};
