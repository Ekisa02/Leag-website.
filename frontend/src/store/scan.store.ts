import { create } from 'zustand';
import type { ScanResult } from '@/types';

interface ScanState {
  scans: ScanResult[];
  isLoading: boolean;
  setScans: (scans: ScanResult[]) => void;
  addScan: (scan: ScanResult) => void;
  setLoading: (loading: boolean) => void;
}

export const useScanStore = create<ScanState>((set) => ({
  scans: [],
  isLoading: false,
  setScans: (scans) => set({ scans }),
  addScan: (scan) => set((state) => ({ scans: [scan, ...state.scans] })),
  setLoading: (isLoading) => set({ isLoading }),
}));
