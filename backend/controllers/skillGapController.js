import Resume from '../models/Resume.js';
import { analyzeSkillGap } from '../services/aiService.js';

export const analyze = async (req, res) => {
  try {
    const { jobDescription, skills } = req.body;
    if (!jobDescription) {
      return res.status(400).json({ success: false, message: 'Job description is required' });
    }

    // Use provided skills or fetch from latest resume
    let userSkills = skills;
    if (!userSkills || !Array.isArray(userSkills)) {
      const latestResume = await Resume.findOne({ userId: req.user._id }).sort({ createdAt: -1 });
      userSkills = latestResume?.skills || [];
    }

    if (!userSkills.length) {
      return res.status(400).json({ success: false, message: 'No skills found. Upload a resume first or provide skills manually.' });
    }

    const result = await analyzeSkillGap(userSkills, jobDescription);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
