require('dotenv').config();

const bcrypt = require('bcrypt');
const mongoose = require('mongoose');

const connectDB = require('../config/db');
const User = require('../models/User');
const Flat = require('../models/Flat');
const Message = require('../models/Message');

async function seed() {
  try {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Seed cannot run in production');
    }

    await connectDB();

    await Message.deleteMany({});
    await Flat.deleteMany({});
    await User.deleteMany({});

    const hashedPassword = await bcrypt.hash('123456', 10);

    const admin = await User.create({
      email: 'admin@example.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'User',
      birthDate: '1990-01-01',
      isAdmin: true,
    });

    const user = await User.create({
      email: 'user@example.com',
      password: hashedPassword,
      firstName: 'Regular',
      lastName: 'User',
      birthDate: '2000-01-01',
      isAdmin: false,
    });

    const flat = await Flat.create({
      city: 'Vancouver',
      streetName: 'Robson Street',
      streetNumber: 1000,
      areaSize: 65,
      hasAc: true,
      yearBuilt: 2018,
      rentPrice: 2200,
      dateAvailable: '2026-09-01',
      ownerId: admin._id,
    });

    await Message.create({
      content: 'Is this flat still available?',
      flatId: flat._id,
      senderId: user._id,
    });

    console.log('Development seed completed successfully');
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

seed();