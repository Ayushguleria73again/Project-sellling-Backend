const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  universityId: { type: mongoose.Schema.Types.ObjectId, ref: 'University', required: true },
}, { timestamps: true });

// Ensure college names are unique within a university
collegeSchema.index({ name: 1, universityId: 1 }, { unique: true });

module.exports = mongoose.model('College', collegeSchema);
