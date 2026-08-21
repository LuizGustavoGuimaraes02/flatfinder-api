const Flat = require('../models/Flat');

async function getAllFlats(req, res, next) {
  try {
    const flats = await Flat.find();

    res.status(200).json(flats);
  } catch (err) {
    next(err);
  }
}

async function addFlat(req, res, next) {
  try {
    const {
      city,
      streetName,
      streetNumber,
      areaSize,
      hasAc,
      yearBuilt,
      rentPrice,
      dateAvailable,
    } = req.body;

    const flat = await Flat.create({
      city,
      streetName,
      streetNumber,
      areaSize,
      hasAc,
      yearBuilt,
      rentPrice,
      dateAvailable,
      ownerId: req.user.userId,
    });

    res.status(201).json(flat);
  } catch (err) {
    next(err);
  }
}

async function getFlatById(req, res, next) {
  try {
    const flat = await Flat.findById(req.params.id);

    if (!flat) {
      return res.status(404).json({
        error: 'Flat not found',
      });
    }

    res.status(200).json(flat);
  } catch (err) {
    next(err);
  }
}

async function updateFlat(req, res, next) {
  try {
    const flat = await Flat.findById(req.params.id);

    if (!flat) {
      return res.status(404).json({
        error: 'Flat not found',
      });
    }

    if (flat.ownerId.toString() !== req.user.userId) {
      return res.status(403).json({
        error: 'You are not allowed to update this flat',
      });
    }

    const {
      city,
      streetName,
      streetNumber,
      areaSize,
      hasAc,
      yearBuilt,
      rentPrice,
      dateAvailable,
    } = req.body;

    if (city !== undefined) flat.city = city;
    if (streetName !== undefined) flat.streetName = streetName;
    if (streetNumber !== undefined) flat.streetNumber = streetNumber;
    if (areaSize !== undefined) flat.areaSize = areaSize;
    if (hasAc !== undefined) flat.hasAc = hasAc;
    if (yearBuilt !== undefined) flat.yearBuilt = yearBuilt;
    if (rentPrice !== undefined) flat.rentPrice = rentPrice;
    if (dateAvailable !== undefined) flat.dateAvailable = dateAvailable;

    await flat.save();

    res.status(200).json(flat);
  } catch (err) {
    next(err);
  }
}

async function deleteFlat(req, res, next) {
  try {
    const flat = await Flat.findById(req.params.id);

    if (!flat) {
      return res.status(404).json({
        error: 'Flat not found',
      });
    }

    if (flat.ownerId.toString() !== req.user.userId) {
      return res.status(403).json({
        error: 'You are not allowed to delete this flat',
      });
    }

    await flat.deleteOne();

    res.status(200).json({
      message: 'Flat deleted successfully',
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllFlats,
  addFlat,
  getFlatById,
  updateFlat,
  deleteFlat,
};