import Job from '../models/Job.js';

export const createJob = async (req, res) => {
  try {
    const { company, role, status, date, notes, jobUrl, salary } = req.body;
    if (!company || !role) {
      return res.status(400).json({ success: false, message: 'Company and role are required' });
    }
    const job = await Job.create({ userId: req.user._id, company, role, status, date, notes, jobUrl, salary });
    res.status(201).json({ success: true, data: job });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getJobs = async (req, res) => {
  try {
    const { status, sort = '-date' } = req.query;
    const filter = { userId: req.user._id };
    if (status) filter.status = status;
    const jobs = await Job.find(filter).sort(sort);
    res.json({ success: true, count: jobs.length, data: jobs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateJob = async (req, res) => {
  try {
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
    res.json({ success: true, data: job });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
    res.json({ success: true, message: 'Job deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
