import mongoose from 'mongoose';
import { JOIN_REQUEST_STATUS } from '../constants/statuses.js';

const joinRequestSchema = new mongoose.Schema(
  {
    collegeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'College',
      required: true,
      index: true,
    },
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    requesterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    message: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    status: {
      type: String,
      enum: Object.values(JOIN_REQUEST_STATUS),
      default: JOIN_REQUEST_STATUS.PENDING,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

joinRequestSchema.index({ projectId: 1, requesterId: 1 }, { unique: true });
joinRequestSchema.index({ projectId: 1, status: 1 });

const JoinRequest = mongoose.model('JoinRequest', joinRequestSchema);
export default JoinRequest;
