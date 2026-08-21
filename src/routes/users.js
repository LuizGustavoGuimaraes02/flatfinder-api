const express = require('express');

const {
  registerUser,
  loginUser,
  getUserById,
  getAllUsers,
  updateUser,
  deleteUser,
  addFavouriteFlat,
  removeFavouriteFlat,
} = require('../controllers/usersController');

const auth = require('../middleware/auth');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

router.post('/favourites/:flatId', auth, addFavouriteFlat);
router.delete('/favourites/:flatId', auth, removeFavouriteFlat);

router.get('/', auth, getAllUsers);
router.get('/:id', auth, getUserById);
router.patch('/:id', auth, updateUser);
router.delete('/:id', auth, deleteUser);


module.exports = router;