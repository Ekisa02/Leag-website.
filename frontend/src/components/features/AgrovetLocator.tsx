import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Star, Clock, Navigation } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const mockAgrovets = [
  { id: '1', name: 'Kilimo Agrovets Ltd', address: 'Tom Mboya St, Nairobi CBD', phone: '+254 712 345 678', distance: 1.2, services: ['Pesticides', 'Fertilizers', 'Seeds', 'Consultation'], rating: 4.8, isOpen: true, lat: -1.286, lng: 36.819 },
  { id: '2', name: 'GreenField Supplies', address: 'Ngong Road, Karen', phone: '+254 722 456 789', distance: 3.4, services: ['Seeds', 'Soil Testing', 'Irrigation'], rating: 4.5, isOpen: true, lat: -1.308, lng: 36.760 },
  { id: '3', name: 'AgroPlus Kenya', address: 'Thika Road, Ruiru', phone: '+254 733 567 890', distance: 5.7, services: ['Pesticides', 'Fertilizers', 'Equipment'], rating: 4.2, isOpen: false, lat: -1.147, lng: 36.961 },
  { id: '4', name: 'Shamba Solutions', address: 'Mombasa Road, Mlolongo', phone: '+254 700 678 901', distance: 8.1, services: ['Seeds', 'Consultation', 'Training'], rating: 4.6, isOpen: true, lat: -1.340, lng: 36.895 },
];

export const AgrovetLocator: React.FC = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] font-poppins">Nearby Agrovets</h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Find agricultural suppliers and specialists near you</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Navigation size={14} />}
          onClick={() => setLoading(true)}
        >
          Update Location
        </Button>
      </div>

      {/* Map placeholder */}
      <Card padding="none" className="overflow-hidden">
        <div className="h-52 bg-gradient-to-br from-[var(--color-earth-pale)] to-[var(--color-fog)] flex items-center justify-center relative">
          <div className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle, var(--color-leaf) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }}
          />
          <div className="text-center">
            <MapPin size={36} className="text-[var(--color-leaf)] mx-auto mb-2" />
            <p className="text-sm font-medium text-[var(--color-text-secondary)]">Map View</p>
            <p className="text-xs text-[var(--color-text-muted)]">Connect Google Maps API for live map</p>
          </div>
          {/* Pins */}
          {mockAgrovets.map((v, i) => (
            <motion.div
              key={v.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`absolute w-5 h-5 rounded-full border-2 border-white shadow-md cursor-pointer transition-transform hover:scale-125
                ${selected === v.id ? 'bg-[var(--color-sun)] scale-125' : 'bg-[var(--color-leaf)]'}`}
              style={{
                left: `${20 + i * 18}%`,
                top: `${30 + (i % 2) * 30}%`,
              }}
              onClick={() => setSelected(selected === v.id ? null : v.id)}
            />
          ))}
        </div>
      </Card>

      {/* Agrovet list */}
      <div className="space-y-3">
        {mockAgrovets.map((agrovet, i) => (
          <motion.div
            key={agrovet.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card
              padding="md"
              hover
              onClick={() => setSelected(selected === agrovet.id ? null : agrovet.id)}
              className={`border transition-all ${selected === agrovet.id ? 'border-[var(--color-leaf)] shadow-[var(--shadow-card)]' : 'border-transparent'}`}
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[var(--color-earth-pale)] flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-[var(--color-leaf)]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-[var(--color-text-primary)] text-sm">{agrovet.name}</h3>
                    <div className="flex items-center gap-1 shrink-0">
                      <Star size={12} className="fill-[var(--color-sun)] text-[var(--color-sun)]" />
                      <span className="text-xs font-bold text-[var(--color-text-primary)]">{agrovet.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{agrovet.address}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-[var(--color-text-muted)] flex items-center gap-1">
                      <Navigation size={10} />
                      {agrovet.distance} km away
                    </span>
                    <Badge variant={agrovet.isOpen ? 'success' : 'neutral'} dot size="sm">
                      {agrovet.isOpen ? 'Open' : 'Closed'}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {agrovet.services.slice(0, 3).map((s) => (
                      <span key={s} className="px-2 py-0.5 bg-[var(--color-fog)] rounded-full text-[10px] text-[var(--color-text-muted)]">{s}</span>
                    ))}
                    {agrovet.services.length > 3 && (
                      <span className="px-2 py-0.5 bg-[var(--color-fog)] rounded-full text-[10px] text-[var(--color-text-muted)]">+{agrovet.services.length - 3}</span>
                    )}
                  </div>
                </div>
              </div>

              {selected === agrovet.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 pt-4 border-t border-[var(--color-border)] flex gap-2"
                >
                  <Button size="sm" leftIcon={<Phone size={13} />} onClick={(e) => { e.stopPropagation(); window.open(`tel:${agrovet.phone}`); }}>
                    Call
                  </Button>
                  <Button size="sm" variant="secondary" leftIcon={<Navigation size={13} />} onClick={(e) => { e.stopPropagation(); window.open(`https://maps.google.com/?q=${agrovet.lat},${agrovet.lng}`); }}>
                    Directions
                  </Button>
                  <span className="text-xs text-[var(--color-text-muted)] flex items-center ml-2">{agrovet.phone}</span>
                </motion.div>
              )}
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
