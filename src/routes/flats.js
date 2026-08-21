const express = require('express');

const { addMessage,
        getMessages,
        getUserMessages
} = require('../controllers/messagesController');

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

router.post('/:id/messages', auth, addMessage);
router.get('/:id/messages', auth, getMessages);
router.get('/:id/messages/:senderId', auth, getUserMessages);

module.exports = router;