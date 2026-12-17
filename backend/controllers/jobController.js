const JobApplication = require('../models/JobApplication');

// @desc    Get all job applications for logged-in user (with optional status & search filters)
// @route   GET /api/jobs
const getJobs = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const query = { user: req.user._id };

    if (status && status !== 'All') {
      query.status = status;
    }

    if (search && search.trim() !== '') {
      query.$or = [
        { company: { $regex: search.trim(), $options: 'i' } },
        { role: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    const jobs = await JobApplication.find(query).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    next(error);
  }
};

// @desc    Get pipeline summary statistics using MongoDB aggregation
// @route   GET /api/jobs/stats
const getJobStats = async (req, res, next) => {
  try {
    const stats = await JobApplication.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const summary = {
      Total: 0,
      Wishlist: 0,
      Applied: 0,
      Assessment: 0,
      Interview: 0,
      Offer: 0,
      Rejected: 0,
    };

    stats.forEach((item) => {
      summary[item._id] = item.count;
      summary.Total += item.count;
    });

    res.json(summary);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new job application
// @route   POST /api/jobs
const createJob = async (req, res, next) => {
  try {
    const { company, role, status, jobType, location, deadlineDate, jobUrl, notes } = req.body;

    if (!company || !role) {
      res.status(400);
      throw new Error('Company and role are required fields');
    }

    const job = await JobApplication.create({
      user: req.user._id,
      company,
      role,
      status: status || 'Applied',
      jobType: jobType || 'Internship',
      location: location || 'Remote',
      deadlineDate: deadlineDate || null,
      jobUrl: jobUrl || '',
      notes: notes || '',
    });

    res.status(201).json(job);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a job application
// @route   PUT /api/jobs/:id
const updateJob = async (req, res, next) => {
  try {
    const job = await JobApplication.findById(req.params.id);

    if (!job) {
      res.status(404);
      throw new Error('Job application not found');
    }

    if (job.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to update this application');
    }

    const updatedJob = await JobApplication.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json(updatedJob);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a job application
// @route   DELETE /api/jobs/:id
const deleteJob = async (req, res, next) => {
  try {
    const job = await JobApplication.findById(req.params.id);

    if (!job) {
      res.status(404);
      throw new Error('Job application not found');
    }

    if (job.user.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to delete this application');
    }

    await job.deleteOne();
    res.json({ message: 'Job application removed', id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = { getJobs, getJobStats, createJob, updateJob, deleteJob };