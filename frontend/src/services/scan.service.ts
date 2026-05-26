import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  Timestamp,
  getDocs,
  limit,
} from 'firebase/firestore';
import { db } from './firebase';
import type { ScanResult } from '@/types';

const SCANS_COLLECTION = 'scans';

export const scanDbService = {
  saveScan: async (scan: Omit<ScanResult, 'id'>) => {
    const docRef = await addDoc(collection(db, SCANS_COLLECTION), {
      ...scan,
      timestamp: Timestamp.now(),
    });
    return docRef.id;
  },

  subscribeToUserScans: (
    userId: string,
    callback: (scans: ScanResult[]) => void,
    onError?: (error: Error) => void
  ) => {
    const q = query(
      collection(db, SCANS_COLLECTION),
      where('userId', '==', userId),
      orderBy('timestamp', 'desc'),
      limit(50)
    );

    return onSnapshot(
      q,
      (snapshot) => {
        const scans: ScanResult[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
          timestamp: doc.data().timestamp?.toDate?.() || new Date(),
        })) as ScanResult[];
        callback(scans);
      },
      (error) => onError?.(error)
    );
  },

  getUserScans: async (userId: string): Promise<ScanResult[]> => {
    const q = query(
      collection(db, SCANS_COLLECTION),
      where('userId', '==', userId),
      orderBy('timestamp', 'desc'),
      limit(100)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate?.() || new Date(),
    })) as ScanResult[];
  },
};
