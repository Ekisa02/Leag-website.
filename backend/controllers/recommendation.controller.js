const { asyncHandler } = require('../middlewares/error.middleware');
const { getDetailedRecommendation } = require('../services/openrouter.service');

const getRecommendation = asyncHandler(async (req, res) => {
  const { disease, cropType, context } = req.body;

  if (!disease || !cropType) {
    return res.status(400).json({ error: 'Disease name and crop type are required.' });
  }

  const result = await getDetailedRecommendation(disease, cropType, context || '');
  res.json(result);
});

module.exports = { getRecommendation };
