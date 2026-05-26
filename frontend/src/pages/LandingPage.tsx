import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Leaf, Shield, TrendingUp, CloudSun, MapPin, ChevronDown, Scan, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const FloatingLeaf: React.FC<{ delay: number; x: number; size: number }> = ({ delay, x, size }) => (
  <motion.div
    animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5], opacity: [0.3, 0.6, 0.3] }}
    transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    className="absolute pointer-events-none"
    style={{ left: `${x}%`, top: `${20 + delay * 10}%`, fontSize: size }}
  >
    🌿
  </motion.div>
);

const stats = [
  { value: '10K+', label: 'Farmers Helped' },
  { value: '95%', label: 'Detection Accuracy' },
  { value: '50+', label: 'Disease Types' },
  { value: '6', label: 'Countries Active' },
];

const features = [
  { icon: <Scan size={22} />, title: 'AI Disease Detection', desc: 'Upload a leaf photo for instant diagnosis powered by machine learning.' },
  { icon: <CloudSun size={22} />, title: 'Weather Intelligence', desc: 'Hyperlocal weather data and climate predictions tailored for your farm.' },
  { icon: <TrendingUp size={22} />, title: 'Farm Analytics', desc: 'Track crop health trends and get predictive intelligence for every season.' },
  { icon: <MapPin size={22} />, title: 'Agrovet Network', desc: 'Connect with nearby suppliers, vets, and agricultural specialists instantly.' },
  { icon: <Shield size={22} />, title: 'Preventive Actions', desc: 'AI-powered treatment plans and proactive recommendations to protect yields.' },
  { icon: <Leaf size={22} />, title: 'Climate-Smart Advice', desc: 'Sustainable farming guidance adapted to your region\'s climate patterns.' },
];

const weatherPreview = {
  temp: 24, condition: 'Partly Cloudy', icon: '⛅',
  humidity: 68, wind: 12,
  forecast: [
    { day: 'Mon', icon: '☀️', high: 26, low: 18 },
    { day: 'Tue', icon: '⛅', high: 23, low: 16 },
    { day: 'Wed', icon: '🌧️', high: 19, low: 14 },
    { day: 'Thu', icon: '⛅', high: 22, low: 15 },
    { day: 'Fri', icon: '☀️', high: 28, low: 19 },
  ],
};

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--color-mist)] overflow-hidden">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass border-b border-white/30"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl gradient-leaf flex items-center justify-center shadow-md">
            <Leaf size={18} className="text-white" />
          </div>
          <div>
            <span className="font-bold text-[var(--color-earth)] font-poppins text-sm leading-none">AgroShield</span>
            <span className="text-[10px] text-[var(--color-text-muted)] block leading-none">360 Platform</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          {['Features', 'How It Works', 'About'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-earth)] transition-colors font-medium">
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => navigate('/auth')}>Sign In</Button>
          <Button size="sm" onClick={() => navigate('/auth')}>Get Started</Button>
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="relative min-h-screen gradient-hero flex items-center overflow-hidden pt-16">
        {/* Floating leaves */}
        {[{ delay: 0, x: 5, size: 24 }, { delay: 1.2, x: 85, size: 18 }, { delay: 0.6, x: 70, size: 30 }, { delay: 2, x: 15, size: 20 }].map((l, i) => (
          <FloatingLeaf key={i} {...l} />
        ))}

        {/* Background circles */}
        <div className="absolute -right-32 -top-32 w-96 h-96 rounded-full bg-white/5" />
        <div className="absolute -left-24 bottom-0 w-80 h-80 rounded-full bg-white/5" />

        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/80 text-xs mb-6 border border-white/20">
                <span className="w-2 h-2 rounded-full bg-[var(--color-leaf-light)] animate-pulse" />
                AI-Powered Agricultural Intelligence
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-white font-poppins leading-tight mb-6">
                Protect Your{' '}
                <span className="text-gradient">Harvest</span>{' '}
                with AI
              </h1>

              <p className="text-lg text-white/70 mb-8 leading-relaxed max-w-lg">
                Detect crop diseases instantly, get climate-smart recommendations, and connect with agricultural experts — all from your phone.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <Button
                  size="lg"
                  className="gradient-leaf text-white border-0 shadow-xl"
                  onClick={() => navigate('/auth')}
                  rightIcon={<ArrowRight size={18} />}
                >
                  Get Started Free
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  className="text-white border border-white/30 hover:bg-white/10"
                  onClick={() => navigate('/auth')}
                  leftIcon={<Scan size={18} />}
                >
                  Detect Disease
                </Button>
              </div>

              <div className="flex flex-wrap gap-4">
                {['Free to use', 'No expertise needed', 'Works offline'].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-white/70 text-sm">
                    <CheckCircle size={14} className="text-[var(--color-leaf-light)]" />
                    {f}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Weather preview card */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            >
              <div className="glass rounded-[var(--radius-xl)] p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-white/60">Current Weather</p>
                    <p className="text-xs text-white/40">Nairobi, Kenya</p>
                  </div>
                  <motion.div
                    animate={{ y: [-2, 2, -2] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-5xl"
                  >
                    {weatherPreview.icon}
                  </motion.div>
                </div>

                <div className="text-white mb-4">
                  <div className="flex items-end gap-1">
                    <span className="text-5xl font-bold font-poppins">{weatherPreview.temp}°</span>
                    <span className="text-xl text-white/60 mb-1">C</span>
                  </div>
                  <p className="text-sm text-white/70">{weatherPreview.condition}</p>
                </div>

                <div className="flex gap-4 pb-4 border-b border-white/20 mb-4">
                  <div className="text-center text-white">
                    <p className="text-xs opacity-50">Humidity</p>
                    <p className="text-sm font-semibold">{weatherPreview.humidity}%</p>
                  </div>
                  <div className="text-center text-white">
                    <p className="text-xs opacity-50">Wind</p>
                    <p className="text-sm font-semibold">{weatherPreview.wind} km/h</p>
                  </div>
                  <div className="text-center text-white">
                    <p className="text-xs opacity-50">Status</p>
                    <p className="text-sm font-semibold text-green-400">Good 🌱</p>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-1">
                  {weatherPreview.forecast.map((d) => (
                    <div key={d.day} className="flex flex-col items-center gap-1 p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors text-white">
                      <span className="text-[10px] opacity-60">{d.day}</span>
                      <span className="text-base">{d.icon}</span>
                      <span className="text-xs font-bold">{d.high}°</span>
                      <span className="text-[10px] opacity-50">{d.low}°</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 rounded-xl bg-white/10">
                  <p className="text-xs text-white/70">🌱 <strong>Farming insight:</strong> Good conditions for planting and fieldwork today. Expect rain Wednesday.</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40"
          >
            <ChevronDown size={24} />
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-16 border-b border-[var(--color-border)]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl font-bold text-[var(--color-leaf)] font-poppins">{stat.value}</p>
                <p className="text-sm text-[var(--color-text-muted)] mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-[var(--color-mist)]">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-[var(--color-leaf)] font-medium text-sm uppercase tracking-widest mb-3">Platform Features</p>
              <h2 className="text-4xl font-bold text-[var(--color-text-primary)] font-poppins mb-4">Everything a farmer needs</h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">One platform to detect diseases, understand weather, analyze trends, and connect with experts.</p>
            </motion.div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-[var(--color-earth-pale)] flex items-center justify-center text-[var(--color-leaf)] mb-4">
                  {f.icon}
                </div>
                <h3 className="font-bold text-[var(--color-text-primary)] font-poppins mb-2">{f.title}</h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white font-poppins mb-4">Start protecting your crops today</h2>
            <p className="text-white/70 mb-8 max-w-lg mx-auto">Join thousands of farmers using AgroShield360 to grow smarter and harvest more.</p>
            <div className="flex justify-center gap-3 flex-wrap">
              <Button
                size="lg"
                className="bg-white text-[var(--color-earth)] hover:bg-[var(--color-earth-pale)]"
                onClick={() => navigate('/auth')}
              >
                Get Started Free
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="text-white border border-white/30 hover:bg-white/10"
                onClick={() => navigate('/auth')}
              >
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[var(--color-earth)] text-white/60 py-8">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg gradient-leaf flex items-center justify-center">
              <Leaf size={14} className="text-white" />
            </div>
            <span className="font-bold text-white font-poppins text-sm">AgroShield360</span>
          </div>
          <p className="text-xs">© 2024 AgroShield360. Built for African Agriculture.</p>
          <div className="flex gap-4 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
