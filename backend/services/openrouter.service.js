const axios = require('axios');

const OPENROUTER_BASE = 'https://openrouter.ai/api/v1';

const openRouterClient = axios.create({
  baseURL: OPENROUTER_BASE,
  headers: {
    'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
    'HTTP-Referer': process.env.SITE_URL || 'https://agroshield360.vercel.app',
    'X-Title': 'AgroShield360',
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

/**
 * Analyze a crop leaf image for disease using a vision model
 */
const analyzeLeafImage = async (imageBase64, cropType) => {
  const response = await openRouterClient.post('/chat/completions', {
    model: process.env.OPENROUTER_MODEL || 'nvidia/nemotron-nano-12b-v2-vl:free',
    max_tokens: 1000,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image_url',
            image_url: { url: `data:image/jpeg;base64,${imageBase64}` },
          },
          {
            type: 'text',
            text: `You are an expert agricultural plant pathologist. Analyze this ${cropType} leaf image and respond ONLY with a valid JSON object in this exact format:
{
  "disease": "Disease name (or 'Healthy' if no disease detected)",
  "confidence": 0.87,
  "severity": "low|medium|high",
  "description": "Brief 1-2 sentence description of the condition",
  "treatment": "Specific, actionable treatment recommendation in 2-3 sentences",
  "preventiveActions": ["action 1", "action 2", "action 3"]
}
Be precise and practical. Confidence should be a decimal between 0 and 1.`,
          },
        ],
      },
    ],
  });

  const content = response.data.choices[0]?.message?.content || '';
  
  // Parse JSON from response
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('Could not parse AI response');
  
  return JSON.parse(jsonMatch[0]);
};

/**
 * Get detailed treatment and advice using a text model
 */
const getDetailedRecommendation = async (disease, cropType, context = '') => {
  const response = await openRouterClient.post('/chat/completions', {
    model: process.env.OPENROUTER_MODEL_TEXT || 'arcee-ai/trinity-large-preview:free',
    max_tokens: 800,
    messages: [
      {
        role: 'system',
        content: 'You are a climate-smart agricultural advisor for smallholder farmers in Africa. Provide practical, affordable, and locally-relevant advice. Keep responses concise and actionable.',
      },
      {
        role: 'user',
        content: `Provide detailed treatment and prevention advice for ${disease} in ${cropType} crops. ${context}
        
Respond in JSON format:
{
  "immediateActions": ["action 1", "action 2"],
  "treatment": "Detailed treatment plan",
  "organicOptions": ["organic treatment 1", "organic treatment 2"],
  "chemicalOptions": ["chemical option 1"],
  "prevention": ["prevention step 1", "prevention step 2", "prevention step 3"],
  "climateTips": "Climate-smart farming tip relevant to this disease",
  "estimatedRecovery": "Timeline for crop recovery"
}`,
      },
    ],
  });

  const content = response.data.choices[0]?.message?.content || '';
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('Could not parse recommendation response');
  
  return JSON.parse(jsonMatch[0]);
};

module.exports = { analyzeLeafImage, getDetailedRecommendation };
