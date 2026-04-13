import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['Applied', 'Interview', 'Rejected', 'Offer'],
      default: 'Applied',
    },
    date: { type: Date, default: Date.now },
    notes: { type: String },
    jobUrl: { type: String },
    salary: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model('Job', jobSchema);
