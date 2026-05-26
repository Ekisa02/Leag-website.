const { asyncHandler } = require('../middlewares/error.middleware');

// Mock data — replace with Google Places API or a real database
const mockAgrovets = [
  { id: '1', name: 'Kilimo Agrovets Ltd', address: 'Tom Mboya St, Nairobi CBD', phone: '+254 712 345 678', lat: -1.2864, lng: 36.8194, services: ['Pesticides', 'Fertilizers', 'Seeds', 'Consultation'], rating: 4.8, isOpen: true },
  { id: '2', name: 'GreenField Supplies', address: 'Ngong Road, Karen', phone: '+254 722 456 789', lat: -1.3082, lng: 36.7598, services: ['Seeds', 'Soil Testing', 'Irrigation'], rating: 4.5, isOpen: true },
  { id: '3', name: 'AgroPlus Kenya', address: 'Thika Road, Ruiru', phone: '+254 733 567 890', lat: -1.1473, lng: 36.9613, services: ['Pesticides', 'Fertilizers', 'Equipment'], rating: 4.2, isOpen: false },
  { id: '4', name: 'Shamba Solutions', address: 'Mombasa Road, Mlolongo', phone: '+254 700 678 901', lat: -1.3403, lng: 36.8948, services: ['Seeds', 'Consultation', 'Training'], rating: 4.6, isOpen: true },
  { id: '5', name: 'FarmCare Centre', address: 'Waiyaki Way, Westlands', phone: '+254 711 789 012', lat: -1.2634, lng: 36.7953, services: ['Pesticides', 'Veterinary', 'Seeds'], rating: 4.4, isOpen: true },
];

const getDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const getNearbyAgrovets = asyncHandler(async (req, res) => {
  const { lat, lon, radius = 20 } = req.query;

  const latitude = parseFloat(lat);
  const longitude = parseFloat(lon);

  if (isNaN(latitude) || isNaN(longitude)) {
    return res.status(400).json({ error: 'Valid location coordinates are required.' });
  }

  const nearby = mockAgrovets
    .map((a) => ({
      ...a,
      distance: Math.round(getDistance(latitude, longitude, a.lat, a.lng) * 10) / 10,
    }))
    .filter((a) => a.distance <= parseFloat(radius))
    .sort((a, b) => a.distance - b.distance);

  res.json(nearby);
});

module.exports = { getNearbyAgrovets };
