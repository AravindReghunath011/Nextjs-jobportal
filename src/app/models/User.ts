// models/User.ts
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Define a sub-schema for experience
const experienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  position: { type: String, required: true },
  duration: { type: String, required: true }, // e.g., Jan 2022 - Present
  description: { type: String, default: '' },
});

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['candidate', 'recruiter'],
      default: 'candidate',
    },
    profile: {
      phone: { type: String, default: '' },
      location: { type: String, default: '' },
      skills: { type: [String], default: [] }, // array of skills
      experience: { type: [experienceSchema], default: [] }, // detailed experience entries
      resumeUrl: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

// Pre-save hook to hash password
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare password
userSchema.methods.comparePassword = async function (candidatePassword: string) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;
