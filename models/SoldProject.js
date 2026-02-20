const mongoose = require('mongoose');

const soldProjectSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  universityId: { type: mongoose.Schema.Types.ObjectId, ref: 'University', required: true },
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College', required: true },
  course: { type: String, required: true },
  batch: { type: String, required: true },
  soldAt: { type: Date, default: Date.now },
  leadId: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead', required: true },
}, { timestamps: true });

// CRITICAL BUSINESS RULE: A project can only be sold once for a specific group
soldProjectSchema.index({ 
  projectId: 1, 
  universityId: 1, 
  collegeId: 1, 
  course: 1, 
  batch: 1 
}, { unique: true });

module.exports = mongoose.model('SoldProject', soldProjectSchema);
