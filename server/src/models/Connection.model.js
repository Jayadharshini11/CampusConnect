import mongoose from 'mongoose';
import { CONNECTION_STATUS } from '../constants/statuses.js';

const connectionSchema = new mongoose.Schema(
  {
    collegeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'College',
      required: true,
      index: true,
    },
    requesterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    recipientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(CONNECTION_STATUS),
      default: CONNECTION_STATUS.PENDING,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

connectionSchema.index({ requesterId: 1, recipientId: 1 }, { unique: true });
connectionSchema.index({ collegeId: 1, recipientId: 1, status: 1 });
connectionSchema.index({ collegeId: 1, requesterId: 1, status: 1 });

const Connection = mongoose.model('Connection', connectionSchema);
export default Connection;
