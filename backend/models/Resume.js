import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    filename: { type: String },
    rawText: { type: String },
    skills: [{ type: String }],
    missingSkills: [{ type: String }],
    score: { type: Number, min: 0, max: 100, default: 0 },
    improvements: [{ type: String }],
    analysisData: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

export default mongoose.model('Resume', resumeSchema);
