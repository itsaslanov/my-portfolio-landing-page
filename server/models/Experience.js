import mongoose from "mongoose";

const experienceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: false
  },
  company: {
    type: String,
    required: false
  },
  description: {
    type: String,  // Array of bullet points
    required: false
  },
  periodStart: {
    type: Date,
    required: false
  },
  periodEnd: {
    type: Date,
    default: null  // null means "present"
  }
}, { timestamps: true });


const Experience = mongoose.model('Experience', experienceSchema);

export default Experience;
