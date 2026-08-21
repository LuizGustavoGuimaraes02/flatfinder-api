const Message = require('../models/Message');
const Flat = require('../models/Flat');

async function addMessage(req, res, next) {
  try {
    const flat = await Flat.findById(req.params.id);

    if (!flat) {
      return res.status(404).json({
        error: 'Flat not found',
      });
    }

    const { content } = req.body;

    if (!content) {
      return res.status(400).json({
        error: 'Message content is required',
      });
    }

    const message = await Message.create({
      content,
      flatId: flat._id,
      senderId: req.user.userId,
    });

    res.status(201).json(message);
  } catch (err) {
    next(err);
  }
}

async function getMessages(req, res, next) {
  try {
    const flat = await Flat.findById(req.params.id);

    if (!flat) {
      return res.status(404).json({
        error: 'Flat not found',
      });
    }

    if (flat.ownerId.toString() !== req.user.userId) {
      return res.status(403).json({
        error: 'Only the flat owner can view messages',
      });
    }

    const messages = await Message.find({
      flatId: flat._id,
    });

    res.status(200).json(messages);
  } catch (err) {
    next(err);
  }
}

async function getUserMessages(req, res, next) {
  try {
    const { id, senderId } = req.params;

    if (senderId !== req.user.userId) {
      return res.status(403).json({
        error: 'You can only view your own messages',
      });
    }

    const flat = await Flat.findById(id);

    if (!flat) {
      return res.status(404).json({
        error: 'Flat not found',
      });
    }

    const messages = await Message.find({
      flatId: flat._id,
      senderId,
    });

    res.status(200).json(messages);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  addMessage,
  getMessages,
  getUserMessages,
};