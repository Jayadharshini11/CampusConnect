import mongoose from 'mongoose';
import { ALL_ROLES, ROLES } from '../constants/roles.js';

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: ALL_ROLES,
      default: ROLES.STUDENT,
    },
    collegeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'College',
      required: function requiredCollegeId() {
        return this.role === ROLES.STUDENT || this.role === ROLES.COLLEGE_ADMIN;
      },
      index: true,
    },
    department: {
      type: String,
      trim: true,
      maxlength: 100,
    },
    academicYear: {
      type: Number,
      min: 1,
      max: 6,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    refreshTokenHash: {
      type: String,
      select: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        delete ret.refreshTokenHash;
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Supports college-scoped user/student queries and admin role filtering
userSchema.index({ collegeId: 1, role: 1 });

const User = mongoose.models.User || mongoose.model('User', userSchema);
export default User;
