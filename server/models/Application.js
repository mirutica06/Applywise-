
const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    companyInitials: String,
    brandColor: String,
    position: { type: String, required: true, trim: true },
    location: { type: String, default: 'Remote' },
    type: { type: String, default: 'Internship' },
    dateApplied: { type: String, required: true },
    status: { type: String, default: 'Applied' },
    compensation: { type: String, default: 'TBD' },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
