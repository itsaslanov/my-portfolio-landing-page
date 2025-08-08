import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// Get user info (assuming only one user)
router.get('/', async (req, res) => {
  try {
    const user = await User.findOne({}); // first user
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update user info
router.put('/:id', async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Create user (run only once)
router.post('/', async (req, res) => {
  try {
    const user = new User(req.body);
    const saved = await user.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
