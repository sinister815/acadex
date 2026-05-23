import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    reportedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    note: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Note',
    },
    reason: {
      type: String,
      required: true,
      enum: ['spam', 'inappropriate', 'copyright', 'misleading', 'other'],
    },
    description: { type: String, maxlength: 500, default: '' },
    status: {
      type: String,
      enum: ['open', 'resolved', 'dismissed'],
      default: 'open',
      index: true,
    },
    resolvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export const Report = mongoose.model('Report', reportSchema);
