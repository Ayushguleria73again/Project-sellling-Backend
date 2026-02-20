const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  techStack: [{ type: String }],
  previewImages: [{ type: String }], // URLs
  demoLink: { type: String },
  deliverables: [{ type: String }], // e.g. ["Source Code", "Documentation"]
  features: [{ type: String }], // e.g. ["Admin Dashboard", "Payment Integration"]
  category: { type: String }, // e.g. "Full Stack", "Mobile App"
  priceText: { type: String, required: true },
  sellerName: { type: String },
  sellerPhone: { type: String },
  viewCount: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
