import express from 'express';
import Experience from '../models/Experience.js';

const router = express.Router();

// GET all experiences (no filter)
router.get('/', async (req, res) => {
  try {
    const experiences = await Experience.find();
    res.json(experiences);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET experiences by userId
router.get('/:userId', async (req, res) => {
  try {
    const experiences = await Experience.find({ userId: req.params.userId });
    res.json(experiences);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST, PUT, DELETE routes as you have them
router.post('/', async (req, res) => {
  const experience = new Experience(req.body);
  try {
    const savedExperience = await experience.save();
    res.status(201).json(savedExperience);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updatedExp = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedExp);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete single experience by ID
router.delete('/:id', async (req, res) => {
  try {
    await Experience.findByIdAndDelete(req.params.id);
    res.json({ message: 'Experience deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
