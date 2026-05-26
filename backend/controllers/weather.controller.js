const { asyncHandler } = require('../middlewares/error.middleware');
const { getWeatherData } = require('../services/weather.service');

const getWeather = asyncHandler(async (req, res) => {
  const { lat, lon } = req.query;

  const latitude = parseFloat(lat);
  const longitude = parseFloat(lon);

  if (isNaN(latitude) || isNaN(longitude)) {
    return res.status(400).json({ error: 'Valid latitude and longitude are required.' });
  }

  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    return res.status(400).json({ error: 'Coordinates are out of valid range.' });
  }

  const data = await getWeatherData(latitude, longitude);
  res.json(data);
});

module.exports = { getWeather };
