const express = require('express');

const auth = require('../middleware/auth');

const {
  registerUser,
  loginUser,
  getUserById,
  getAllUsers,
  updateUser,
  deleteUser,
} = require('../controllers/usersController');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/', auth, getAllUsers);
router.get('/:id', auth, getUserById);
router.patch('/:id', auth, updateUser);
router.delete('/:id', auth, deleteUser);

module.exports = router;