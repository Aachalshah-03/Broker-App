const Flat = require('../models/Flat');

async function getAllFlats(req, res) {
  const flats = await Flat.find().sort({ createdAt: -1 });
  res.json(flats);
}

async function addFlat(req, res) {
  const {
    title,
    location,
    price,
    configuration,
    floor,
    facing,
    sqft,
    furnishing,
    description,
    ownerName,
    phone,
  } = req.body;

  if (!title || !location || !price || !configuration || !sqft) {
    return res.status(400).json({
      message: 'Title, location, price, configuration and sqft are required',
    });
  }

  const images = (req.files || []).map((file) => `/uploads/${file.filename}`);

  const newFlat = await Flat.create({
    title,
    location,
    price,
    configuration,
    floor,
    facing,
    sqft,
    furnishing,
    description,
    ownerName,
    phone,
    images,
  });

  res.status(201).json(newFlat);
}

module.exports = {
  getAllFlats,
  addFlat,
};
