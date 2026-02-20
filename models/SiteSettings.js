const mongoose = require('mongoose');

const siteSettingsSchema = new mongoose.Schema({
  // Only one document should exist — use a fixed key
  key: { type: String, default: 'main', unique: true },

  // Contact information
  email: { type: String, default: 'support@uniprojects.edu' },
  phone: { type: String, default: '+91 99999 00000' },
  address: { type: String, default: 'Academic Hub, New Delhi' },

  // Social links
  twitter: { type: String, default: '' },
  linkedin: { type: String, default: '' },
  github: { type: String, default: '' },
  instagram: { type: String, default: '' },
  whatsapp: { type: String, default: '' },

  // Specializations (displayed in footer)
  specializations: [{
    label: { type: String, required: true },
    filterParam: { type: String, required: true } // e.g. "?tech=Python" or "?category=Full Stack"
  }]
}, { timestamps: true });

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);
