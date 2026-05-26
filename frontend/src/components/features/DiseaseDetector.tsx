import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Camera, Leaf, AlertCircle, CheckCircle, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge, SeverityBadge } from '@/components/ui/Badge';
import { scanService } from '@/services/api.service';
import { scanDbService } from '@/services/scan.service';
import { useAuthStore } from '@/store/auth.store';
import { useNotificationStore } from '@/store/notification.store';
import type { DiseaseDetectionResult } from '@/types';

const CROP_TYPES = [
  'Maize / Corn',
  'Tomato',
  'Potato',
  'Cassava',
  'Beans',
  'Coffee',
  'Tea',
  'Banana',
  'Sorghum',
  'Wheat',
  'Rice',
  'Other',
];

const compressImage = (file: File, maxWidth = 800): Promise<string> => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    const img = new Image();
    img.onload = () => {
      const ratio = Math.min(maxWidth / img.width, maxWidth / img.height);
      canvas.width = img.width * ratio;
      canvas.height = img.height * ratio;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.src = URL.createObjectURL(file);
  });
};

export const DiseaseDetector: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [cropType, setCropType] = useState('');
  const [result, setResult] = useState<DiseaseDetectionResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [showCropDropdown, setShowCropDropdown] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { user } = useAuthStore();
  const { addNotification } = useNotificationStore();

  const handleFile = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      addNotification({ type: 'error', title: 'Invalid file', message: 'Please upload a valid image file (JPG, PNG, or WebP).' });
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      addNotification({ type: 'warning', title: 'File too large', message: 'Please upload an image smaller than 10MB.' });
      return;
    }
    const compressed = await compressImage(file);
    setSelectedImage(compressed);
    setResult(null);
  }, [addNotification]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const analyzeImage = async () => {
    if (!selectedImage || !cropType) {
      addNotification({ type: 'warning', title: 'Missing information', message: 'Please select an image and choose a crop type before analyzing.' });
      return;
    }

    setIsAnalyzing(true);
    try {
      const base64 = selectedImage.split(',')[1];
      const data = await scanService.analyzeImage(base64, cropType);
      setResult(data);

      if (user) {
        await scanDbService.saveScan({
          userId: user.uid,
          cropType,
          diseaseName: data.disease,
          confidence: data.confidence,
          recommendation: data.treatment,
          preventiveActions: data.preventiveActions,
          imageBase64: selectedImage,
          severity: data.severity,
          timestamp: new Date().toISOString(),
        });
      }

      addNotification({
        type: 'success',
        title: 'Analysis complete',
        message: `Detected ${data.disease} with ${Math.round(data.confidence * 100)}% confidence. Scroll down for recommendations.`,
      });
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Analysis failed',
        message: 'We could not analyze the image right now. Please try again.',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] font-poppins">Disease Detection</h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Upload a leaf image for AI-powered diagnosis</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upload section */}
        <div className="space-y-4">
          <Card padding="none" className="overflow-hidden">
            {/* Upload zone */}
            <div
              className={`
                relative min-h-64 flex flex-col items-center justify-center p-6 cursor-pointer
                border-2 border-dashed transition-all duration-200 rounded-[var(--radius-lg)]
                ${isDragging ? 'border-[var(--color-leaf)] bg-[var(--color-earth-pale)]' : 'border-[var(--color-border)] hover:border-[var(--color-leaf-light)] hover:bg-[var(--color-earth-pale)]'}
                ${selectedImage ? 'border-solid border-[var(--color-leaf)]' : ''}
              `}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => !selectedImage && fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              />

              {selectedImage ? (
                <div className="relative w-full">
                  <img
                    src={selectedImage}
                    alt="Uploaded leaf"
                    className="w-full max-h-72 object-contain rounded-xl"
                  />
                  <button
                    onClick={(e) => { e.stopPropagation(); setSelectedImage(null); setResult(null); }}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-[var(--color-danger)] text-white flex items-center justify-center shadow-lg hover:opacity-90 transition-opacity"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <motion.div
                  animate={{ y: isDragging ? -4 : 0 }}
                  className="flex flex-col items-center gap-3 text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[var(--color-earth-pale)] flex items-center justify-center">
                    <Upload size={28} className="text-[var(--color-leaf)]" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-text-primary)] text-sm">Drop leaf image here</p>
                    <p className="text-xs text-[var(--color-text-muted)] mt-1">or click to browse · JPG, PNG up to 10MB</p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Camera / Browse actions */}
            {!selectedImage && (
              <div className="p-4 pt-0 flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  fullWidth
                  leftIcon={<Upload size={14} />}
                  onClick={() => fileInputRef.current?.click()}
                >
                  Browse Files
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  fullWidth
                  leftIcon={<Camera size={14} />}
                  onClick={() => {
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.accept = 'image/*';
                    input.capture = 'environment';
                    input.onchange = (e) => {
                      const file = (e.target as HTMLInputElement).files?.[0];
                      if (file) handleFile(file);
                    };
                    input.click();
                  }}
                >
                  Use Camera
                </Button>
              </div>
            )}
          </Card>

          {/* Crop type selector */}
          <div className="relative">
            <p className="text-sm font-medium text-[var(--color-text-primary)] mb-2">Crop Type</p>
            <button
              onClick={() => setShowCropDropdown(!showCropDropdown)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white text-sm hover:border-[var(--color-leaf-light)] transition-colors"
            >
              <span className={cropType ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-muted)]'}>
                {cropType || 'Select your crop...'}
              </span>
              <ChevronDown size={16} className={`transition-transform ${showCropDropdown ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {showCropDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="absolute top-full left-0 right-0 mt-1 bg-white border border-[var(--color-border)] rounded-[var(--radius-md)] shadow-[var(--shadow-card)] z-20 overflow-hidden"
                >
                  <div className="max-h-48 overflow-y-auto py-1">
                    {CROP_TYPES.map((crop) => (
                      <button
                        key={crop}
                        onClick={() => { setCropType(crop); setShowCropDropdown(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-[var(--color-earth-pale)]
                          ${cropType === crop ? 'bg-[var(--color-earth-pale)] text-[var(--color-leaf-dark)] font-medium' : 'text-[var(--color-text-primary)]'}`}
                      >
                        {crop}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Button
            fullWidth
            size="lg"
            isLoading={isAnalyzing}
            disabled={!selectedImage || !cropType}
            onClick={analyzeImage}
            leftIcon={<Leaf size={18} />}
          >
            {isAnalyzing ? 'Analyzing Leaf...' : 'Analyze for Disease'}
          </Button>
        </div>

        {/* Results section */}
        <AnimatePresence mode="wait">
          {result ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Disease card */}
              <Card padding="md" className={`border-l-4 ${result.severity === 'high' ? 'border-l-[var(--color-danger)]' : result.severity === 'medium' ? 'border-l-[var(--color-warning)]' : 'border-l-[var(--color-success)]'}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${result.severity === 'high' ? 'bg-red-100' : result.severity === 'medium' ? 'bg-amber-100' : 'bg-green-100'}`}>
                      {result.severity === 'high' ? <AlertCircle size={20} className="text-[var(--color-danger)]" /> : <CheckCircle size={20} className="text-[var(--color-success)]" />}
                    </div>
                    <div>
                      <p className="font-bold text-[var(--color-text-primary)] font-poppins">{result.disease}</p>
                      <p className="text-xs text-[var(--color-text-muted)]">{cropType}</p>
                    </div>
                  </div>
                  <SeverityBadge severity={result.severity} />
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <div className="flex-1 h-2 bg-[var(--color-fog)] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.confidence * 100}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className={`h-full rounded-full ${result.confidence > 0.8 ? 'gradient-leaf' : 'bg-[var(--color-sun)]'}`}
                    />
                  </div>
                  <span className="text-sm font-bold text-[var(--color-text-primary)] w-12 text-right">
                    {Math.round(result.confidence * 100)}%
                  </span>
                </div>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">Confidence Score</p>
              </Card>

              {/* Description */}
              <Card padding="md">
                <p className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wide mb-2">About this disease</p>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{result.description}</p>
              </Card>

              {/* Treatment */}
              <Card padding="md" className="bg-[var(--color-earth-pale)]">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle size={16} className="text-[var(--color-success)]" />
                  <p className="text-sm font-semibold text-[var(--color-earth)]">Treatment Plan</p>
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{result.treatment}</p>
              </Card>

              {/* Preventive actions */}
              <Card padding="md">
                <p className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wide mb-3">Preventive Actions</p>
                <ul className="space-y-2">
                  {result.preventiveActions.map((action, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]">
                      <span className="w-5 h-5 rounded-full bg-[var(--color-earth-pale)] text-[var(--color-leaf-dark)] text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">{i + 1}</span>
                      {action}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full text-center gap-4 py-12"
            >
              <div className="w-20 h-20 rounded-2xl bg-[var(--color-earth-pale)] flex items-center justify-center">
                <Leaf size={36} className="text-[var(--color-leaf-light)]" />
              </div>
              <div>
                <p className="font-semibold text-[var(--color-text-primary)]">No analysis yet</p>
                <p className="text-sm text-[var(--color-text-muted)] mt-1 max-w-xs">Upload a leaf image and select the crop type to get an AI-powered disease diagnosis.</p>
              </div>
              {[
                { label: 'Maize', diseases: 'Blight, Smut, Rust' },
                { label: 'Tomato', diseases: 'Blight, Mosaic, Wilt' },
                { label: 'Coffee', diseases: 'Rust, Wilt, Berry Borer' },
              ].map((crop) => (
                <div key={crop.label} className="flex items-center gap-3 p-3 rounded-xl bg-[var(--color-fog)] w-full max-w-xs text-left">
                  <Badge variant="success">{crop.label}</Badge>
                  <span className="text-xs text-[var(--color-text-muted)]">{crop.diseases}</span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
