import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CloudSun, Droplets, Wind, Thermometer, Eye } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { weatherService } from '@/services/api.service';
import type { WeatherData } from '@/types';

const mockWeather: WeatherData = {
  temperature: 24,
  humidity: 68,
  condition: 'Partly Cloudy',
  windSpeed: 12,
  description: 'Good conditions for fieldwork today',
  icon: '⛅',
  feelsLike: 26,
  uvIndex: 6,
  precipitation: 15,
  forecast: [
    { day: 'Mon', high: 26, low: 18, condition: 'Sunny', icon: '☀️' },
    { day: 'Tue', high: 23, low: 16, condition: 'Cloudy', icon: '☁️' },
    { day: 'Wed', high: 19, low: 14, condition: 'Rainy', icon: '🌧️' },
    { day: 'Thu', high: 22, low: 15, condition: 'Cloudy', icon: '⛅' },
    { day: 'Fri', high: 28, low: 19, condition: 'Sunny', icon: '☀️' },
  ],
};

interface WeatherWidgetProps {
  compact?: boolean;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ compact = false }) => {
  const [weather, setWeather] = useState<WeatherData>(mockWeather);
  const [location, setLocation] = useState('Nairobi, Kenya');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            setIsLoading(true);
            const data = await weatherService.getWeather(pos.coords.latitude, pos.coords.longitude);
            setWeather(data);
          } catch {
            // fallback to mock
          } finally {
            setIsLoading(false);
          }
        },
        () => setIsLoading(false)
      );
    }
  }, []);

  if (compact) {
    return (
      <Card className="overflow-hidden" padding="none">
        <div className="gradient-earth p-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs opacity-70">{location}</p>
              <div className="flex items-end gap-1 mt-0.5">
                <span className="text-3xl font-bold font-poppins">{weather.temperature}°</span>
                <span className="text-sm opacity-70 mb-1">C</span>
              </div>
              <p className="text-xs opacity-80 mt-0.5">{weather.condition}</p>
            </div>
            <div className="text-4xl">{weather.icon}</div>
          </div>
          <div className="flex gap-4 mt-3 pt-3 border-t border-white/20">
            <div className="flex items-center gap-1.5">
              <Droplets size={12} className="opacity-70" />
              <span className="text-xs">{weather.humidity}%</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Wind size={12} className="opacity-70" />
              <span className="text-xs">{weather.windSpeed} km/h</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Thermometer size={12} className="opacity-70" />
              <span className="text-xs">Feels {weather.feelsLike}°</span>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card padding="none" className="overflow-hidden">
      <div className="gradient-hero p-6 text-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/5" />
        <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-white/5" />

        <div className="relative">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs opacity-70 mb-1">
                <Eye size={12} />
                <span>{location}</span>
              </div>
              <div className="flex items-end gap-2">
                <span className="text-6xl font-bold font-poppins leading-none">{weather.temperature}°</span>
                <span className="text-xl opacity-70 mb-2">C</span>
              </div>
              <p className="text-sm opacity-80 mt-1">{weather.condition}</p>
              <p className="text-xs opacity-60 mt-0.5">{weather.description}</p>
            </div>
            <motion.div
              animate={{ y: [-2, 2, -2] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="text-6xl"
            >
              {weather.icon}
            </motion.div>
          </div>

          <div className="grid grid-cols-4 gap-3 mt-5 pt-4 border-t border-white/20">
            {[
              { icon: <Droplets size={14} />, label: 'Humidity', value: `${weather.humidity}%` },
              { icon: <Wind size={14} />, label: 'Wind', value: `${weather.windSpeed} km/h` },
              { icon: <Thermometer size={14} />, label: 'Feels like', value: `${weather.feelsLike}°C` },
              { icon: <CloudSun size={14} />, label: 'UV Index', value: weather.uvIndex },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="flex justify-center opacity-70">{item.icon}</div>
                <p className="text-xs opacity-60 mt-1">{item.label}</p>
                <p className="text-sm font-semibold mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Forecast */}
      {weather.forecast && (
        <div className="p-4">
          <p className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wide mb-3">5-Day Forecast</p>
          <div className="grid grid-cols-5 gap-2">
            {weather.forecast.map((day) => (
              <div key={day.day} className="flex flex-col items-center gap-1 p-2 rounded-xl bg-[var(--color-fog)] hover:bg-[var(--color-earth-pale)] transition-colors">
                <span className="text-xs text-[var(--color-text-muted)] font-medium">{day.day}</span>
                <span className="text-lg">{day.icon}</span>
                <span className="text-xs font-bold text-[var(--color-text-primary)]">{day.high}°</span>
                <span className="text-xs text-[var(--color-text-muted)]">{day.low}°</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};
