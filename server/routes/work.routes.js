import 'dotenv/config';
import express from 'express';
import Work from '../models/Work.js';
import multer from 'multer';
import { GridFsStorage } from 'multer-gridfs-storage';
import crypto from 'crypto';
import path from 'path';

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

// 1️ Setup GridFS storage

const storage = new GridFsStorage({
  url: process.env.MONGODB_URI,
  file: (req, file) => {
    return new Promise((resolve, reject) => {
      crypto.randomBytes(16, (err, buf) => {
        if (err) return reject(err);
        const filename = buf.toString('hex') + path.extname(file.originalname);
        resolve({ filename, bucketName: 'uploads' });
      });
    });
  },
});

const upload = multer({ storage });

// Upload a file and save Work
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const { projectName, usedTech, description, projectPreview } = req.body;
    const projectImage = req.file.filename;

    const work = new Work({
      projectName,
      usedTech,
      description,
      projectPreview,
      projectImage,
    });

    const savedWork = await work.save();
    res.status(201).json(savedWork);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
