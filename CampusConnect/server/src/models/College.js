import mongoose from 'mongoose';

const collegeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      maxlength: 20,
    },
    emailDomain: {
      type: String,
      trim: true,
      lowercase: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Supports listing active colleges alphabetically (e.g., registration college selector)
collegeSchema.index({ isActive: 1, name: 1 });

const College = mongoose.models.College || mongoose.model('College', collegeSchema);
export default College;
