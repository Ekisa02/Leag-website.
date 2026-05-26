export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export interface ScanResult {
  id: string;
  userId: string;
  cropType: string;
  diseaseName: string;
  confidence: number;
  recommendation: string;
  preventiveActions: string[];
  imageUrl?: string;
  imageBase64?: string;
  timestamp: Date | string;
  severity: 'low' | 'medium' | 'high';
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  condition: string;
  windSpeed: number;
  description: string;
  icon: string;
  feelsLike: number;
  uvIndex?: number;
  precipitation?: number;
  forecast?: WeatherForecast[];
}

export interface WeatherForecast {
  day: string;
  high: number;
  low: number;
  condition: string;
  icon: string;
}

export interface DiseaseDetectionResult {
  disease: string;
  confidence: number;
  treatment: string;
  preventiveActions: string[];
  severity: 'low' | 'medium' | 'high';
  description: string;
}

export interface Agrovet {
  id: string;
  name: string;
  address: string;
  phone: string;
  email?: string;
  distance?: number;
  lat: number;
  lng: number;
  services: string[];
  rating: number;
  isOpen: boolean;
}

export interface AnalyticsData {
  totalScans: number;
  diseaseFrequency: { name: string; count: number; color: string }[];
  cropHealth: { month: string; score: number }[];
  weeklyActivity: { day: string; scans: number }[];
  predictionAccuracy: number;
  topDiseases: string[];
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
}
