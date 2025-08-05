import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },
  headline: {
    type: String,
    required: true
  },
  about: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true  // URL or path to your profile image
  }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export default User;
