import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    format: String,
    bytes: Number,
    resourceType: { type: String, default: 'raw' },
  },
  { _id: false }
);

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: '',
    },
    subject: { type: String, required: true, trim: true, index: true },
    semester: { type: Number, required: true, min: 1, max: 8, index: true },
    branch: { type: String, required: true, trim: true, index: true },
    tags: [{ type: String, trim: true, lowercase: true }],
    type: {
      type: String,
      enum: ['notes', 'pyq', 'cheatsheet', 'other'],
      default: 'notes',
    },
    file: fileSchema,
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    upvoteCount: { type: Number, default: 0 },
    downloadCount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
      index: true,
    },
    isFeatured: { type: Boolean, default: false },
    aiSummary: { type: String, default: '' },
    extractedText: { type: String, default: '' },
  },
  { timestamps: true }
);

noteSchema.index({ title: 'text', description: 'text', tags: 'text' });
noteSchema.index({ subject: 1, semester: 1, branch: 1, createdAt: -1 });
noteSchema.index({ status: 1, createdAt: -1 });

noteSchema.pre('save', function syncUpvoteCount(next) {
  if (this.isModified('upvotes')) {
    this.upvoteCount = this.upvotes.length;
  }
  next();
});

export const Note = mongoose.model('Note', noteSchema);
