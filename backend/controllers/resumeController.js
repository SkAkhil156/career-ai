import Resume from '../models/Resume.js';
import { extractTextFromPDF, cleanupFile } from '../services/resumeParser.js';
import { analyzeResume } from '../services/aiService.js';

export const uploadResume = async (req, res) => {
  const filePath = req.file?.path;
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    // Extract text
    const rawText = await extractTextFromPDF(filePath);
    if (!rawText || rawText.length < 50) {
      return res.status(422).json({ success: false, message: 'Could not extract text from PDF. Ensure it is not a scanned image.' });
    }

    // AI analysis
    const analysis = await analyzeResume(rawText);

    // Save to DB
    const resume = await Resume.create({
      userId: req.user._id,
      filename: req.file.originalname,
      rawText,
      skills: analysis.skills || [],
      missingSkills: analysis.missingSkills || [],
      score: analysis.score || 0,
      improvements: analysis.improvements || [],
      analysisData: analysis,
    });

    res.status(201).json({ success: true, data: resume });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  } finally {
    if (filePath) cleanupFile(filePath);
  }
};

export const getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.params.userId || req.user._id })
      .sort({ createdAt: -1 })
      .select('-rawText');
    res.json({ success: true, data: resumes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getLatestResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .select('-rawText');
    if (!resume) return res.status(404).json({ success: false, message: 'No resume found' });
    res.json({ success: true, data: resume });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
