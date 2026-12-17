const mongoose = require('mongoose');

const jobApplicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    role: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['Wishlist', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'],
      default: 'Applied',
    },
    jobType: {
      type: String,
      enum: ['Internship', 'Full-time', 'Contract'],
      default: 'Internship',
    },
    location: {
      type: String,
      default: 'Remote',
      trim: true,
    },
    deadlineDate: {
      type: Date,
    },
    jobUrl: {
      type: String,
      trim: true,
    },
    notes: {
      type: String,
      maxlength: 500,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('JobApplication', jobApplicationSchema);