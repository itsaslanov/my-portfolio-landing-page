import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true
  },
  description: {
    type: String,  // Array of bullet points
    required: true
  },
  periodStart: {
    type: Date,
    required: true
  },
  periodEnd: {
    type: Date,
    default: null  // null means "present"
  }
}, { timestamps: true });


const Experience = mongoose.model('Experience', experienceSchema);

export default Experience;
