const bcrypt = require('bcrypt');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

async function registerUser(req, res, next) {
  try {
    const {
      email,
      password,
      firstName,
      lastName,
      birthDate,
    } = req.body;

    if (!email || !password || !firstName || !lastName || !birthDate) {
      return res.status(400).json({
        error: 'All required fields must be provided',
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        error: 'Email already registered',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      birthDate,
    });

    res.status(201).json({
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      birthDate: user.birthDate,
      isAdmin: user.isAdmin,
      favouriteFlats: user.favouriteFlats,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  } catch (err) {
    next(err);
  }
}

async function loginUser(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required',
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        error: 'Invalid email or password',
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatches) {
      return res.status(401).json({
        error: 'Invalid email or password',
      });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        isAdmin: user.isAdmin,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1d',
      }
    );

    res.status(200).json({
      token,
    });
  } catch (err) {
    next(err);
  }
}

async function getUserById(req, res, next) {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({
        error: 'User not found',
      });
    }

    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
}

async function getAllUsers(req, res, next) {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({
        error: 'Admin access required',
      });
    }

    const users = await User.find().select('-password');

    res.status(200).json(users);
  } catch (err) {
    next(err);
  }
}

async function updateUser(req, res, next) {
  try {
    const userId = req.params.id;

    const isAccountOwner = req.user.userId === userId;
    const isAdmin = req.user.isAdmin;

    if (!isAccountOwner && !isAdmin) {
      return res.status(403).json({
        error: 'You are not allowed to update this user',
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        error: 'User not found',
      });
    }

    const {
      email,
      firstName,
      lastName,
      birthDate,
    } = req.body;

    if (email !== undefined) {
      user.email = email;
    }

    if (firstName !== undefined) {
      user.firstName = firstName;
    }

    if (lastName !== undefined) {
      user.lastName = lastName;
    }

    if (birthDate !== undefined) {
      user.birthDate = birthDate;
    }

    await user.save();

    res.status(200).json({
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      birthDate: user.birthDate,
      isAdmin: user.isAdmin,
      favouriteFlats: user.favouriteFlats,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  } catch (err) {
    next(err);
  }
}

async function deleteUser(req, res, next) {
  try {
    const userId = req.params.id;

    const isAccountOwner = req.user.userId === userId;
    const isAdmin = req.user.isAdmin;

    if (!isAccountOwner && !isAdmin) {
      return res.status(403).json({
        error: 'You are not allowed to delete this user',
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        error: 'User not found',
      });
    }

    await user.deleteOne();

    res.status(200).json({
      message: 'User deleted successfully',
    });
  } catch (err) {
    next(err);
  }
}

async function addFavouriteFlat(req, res, next) {
  try {
    const userId = req.user.userId;
    const flatId = req.params.flatId;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        error: 'User not found',
      });
    }

    if (user.favouriteFlats.includes(flatId)) {
      return res.status(400).json({
        error: 'Flat is already in favourites',
      });
    }

    user.favouriteFlats.push(flatId);

    await user.save();

    res.status(200).json({
      message: 'Flat added to favourites',
      favouriteFlats: user.favouriteFlats,
    });
  } catch (err) {
    next(err);
  }
}

async function removeFavouriteFlat(req, res, next) {
  try {
    const userId = req.user.userId;
    const flatId = req.params.flatId;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        error: 'User not found',
      });
    }

    if (!user.favouriteFlats.includes(flatId)) {
      return res.status(400).json({
        error: 'Flat is not in favourites',
      });
    }

    user.favouriteFlats = user.favouriteFlats.filter(
      (id) => id.toString() !== flatId
    );

    await user.save();

    res.status(200).json({
      message: 'Flat removed from favourites',
      favouriteFlats: user.favouriteFlats,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  registerUser,
  loginUser,
  getUserById,
  getAllUsers,
  updateUser,
  deleteUser,
  addFavouriteFlat,
  removeFavouriteFlat,
};
