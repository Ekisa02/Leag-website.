const { asyncHandler } = require('../middlewares/error.middleware');
const { analyzeLeafImage } = require('../services/openrouter.service');

// Validation helper
const validateBase64Image = (base64) => {
  if (!base64 || typeof base64 !== 'string') return false;
  if (base64.length > 10 * 1024 * 1024 * 1.37) return false; // ~10MB limit
  return true;
};

const analyzeImage = asyncHandler(async (req, res) => {
  const { imageBase64, cropType } = req.body;

  if (!imageBase64 || !cropType) {
    return res.status(400).json({ error: 'Both an image and crop type are required.' });
  }

  if (!validateBase64Image(imageBase64)) {
    return res.status(400).json({ error: 'Invalid image data. Please upload a valid image.' });
  }

  const validCrops = ['Maize / Corn', 'Tomato', 'Potato', 'Cassava', 'Beans', 'Coffee', 'Tea', 'Banana', 'Sorghum', 'Wheat', 'Rice', 'Other'];
  if (!validCrops.includes(cropType)) {
    return res.status(400).json({ error: 'Invalid crop type selected.' });
  }

  const result = await analyzeLeafImage(imageBase64, cropType);

  res.json({
    ...result,
    analyzedAt: new Date().toISOString(),
    cropType,
  });
});

module.exports = { analyzeImage };
