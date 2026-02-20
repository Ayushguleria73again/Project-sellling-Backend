const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  universityId: { type: mongoose.Schema.Types.ObjectId, ref: 'University', required: true },
  collegeId: { type: mongoose.Schema.Types.ObjectId, ref: 'College', required: true },
  course: { type: String, required: true },
  batch: { type: String, required: true },
  deadline: { type: Date },
  message: { type: String },
  status: { 
    type: String, 
    enum: ['new', 'contacted', 'confirmed', 'cancelled', 'rejected'], 
    default: 'new' 
  },
}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);
