import Job from '../models/Job.js';
import Resume from '../models/Resume.js';
import { generateSuggestions } from '../services/aiService.js';

export const getDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    const [jobs, latestResume] = await Promise.all([
      Job.find({ userId }).sort('-date'),
      Resume.findOne({ userId }).sort({ createdAt: -1 }).select('-rawText'),
    ]);

    // Job stats
    const statusCounts = { Applied: 0, Interview: 0, Rejected: 0, Offer: 0 };
    jobs.forEach((j) => { statusCounts[j.status] = (statusCounts[j.status] || 0) + 1; });

    // Weekly activity (last 6 weeks)
    const now = new Date();
    const weeklyData = Array.from({ length: 6 }, (_, i) => {
      const weekStart = new Date(now);
      weekStart.setDate(now.getDate() - (5 - i) * 7);
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 7);
      return {
        week: `W${i + 1}`,
        applications: jobs.filter((j) => j.date >= weekStart && j.date < weekEnd).length,
        interviews: jobs.filter((j) => j.date >= weekStart && j.date < weekEnd && j.status === 'Interview').length,
      };
    });

    // AI suggestions
    const suggestions = await generateSuggestions({
      skills: latestResume?.skills || [],
      resumeScore: latestResume?.score || 0,
      jobStats: statusCounts,
      totalApplications: jobs.length,
    });

    res.json({
      success: true,
      data: {
        resumeScore: latestResume?.score || 0,
        resumeSkills: latestResume?.skills || [],
        missingSkills: latestResume?.missingSkills || [],
        jobStats: statusCounts,
        totalApplications: jobs.length,
        weeklyData,
        recentJobs: jobs.slice(0, 5),
        suggestions: suggestions.suggestions || [],
        interviewReadinessScore: suggestions.interviewReadinessScore || 0,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
