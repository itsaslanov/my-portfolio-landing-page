import express from 'express';
import Work from '../models/Work.js';

const router = express.Router();

// Get all works for a user
router.get('/', async (req, res) => {
  try {
    const works = await Work.find({ userId: req.params.userId });
    res.json(works);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:userId', async (req, res) => {
  try {
    const works = await Work.find({ userId: req.params.userId });
    res.json(works);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new work/project
router.post('/', async (req, res) => {
  const work = new Work(req.body);
  try {
    const savedWork = await work.save();
    res.status(201).json(savedWork);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a work/project by id
router.put('/:id', async (req, res) => {
  try {
    const updatedWork = await Work.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedWork);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a work/project by id
router.delete('/:id', async (req, res) => {
  try {
    await Work.findByIdAndDelete(req.params.id);
    res.json({ message: 'Work deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
