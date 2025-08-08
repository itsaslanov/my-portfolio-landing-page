import mongoose from 'mongoose';

const workSchema = new mongoose.Schema({
  projectName: { type: String, required: true },
  usedTech: { type: String, required: true },
  projectImage: { type: String, required: true },
  description: { type: String, required: true },
  projectPreview: { type: String, required: true },
});

const Work = mongoose.model('Work', workSchema);

export default Work;
