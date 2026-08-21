const express = require('express');

const {
  getAllFlats,
  addFlat,
  getFlatById,
  updateFlat,
  deleteFlat,
} = require('../controllers/flatsController');

const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getAllFlats);
router.post('/', auth, addFlat);
router.get('/:id', auth, getFlatById);
router.patch('/:id', auth, updateFlat);
router.delete('/:id', auth, deleteFlat);

module.exports = router;