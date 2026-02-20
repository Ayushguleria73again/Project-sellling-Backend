const express = require('express');
const router = express.Router();
const SiteSettings = require('../models/SiteSettings');
const Project = require('../models/Project');

// GET /api/settings — public, returns site settings + dynamic categories
router.get('/', async (req, res) => {
  try {
    // Get or create default settings
    let settings = await SiteSettings.findOne({ key: 'main' });
    if (!settings) {
      settings = await SiteSettings.create({
        key: 'main',
        specializations: [
          { label: 'AI & Machine Learning', filterParam: '?tech=Python' },
          { label: 'Full-Stack Dev', filterParam: '?tech=React' },
          { label: 'Blockchain Solutions', filterParam: '?tech=Solidity' },
          { label: 'Embedded Systems', filterParam: '?tech=IoT' }
        ]
      });
    }

    // Also fetch dynamic category stats from projects
    const categories = await Project.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      ...settings.toObject(),
      categories: categories.map(c => ({ name: c._id, count: c.count }))
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/settings — admin only, update site settings
router.put('/', async (req, res) => {
  try {
    const { email, phone, address, twitter, linkedin, github, instagram, whatsapp, specializations } = req.body;

    const settings = await SiteSettings.findOneAndUpdate(
      { key: 'main' },
      { email, phone, address, twitter, linkedin, github, instagram, whatsapp, specializations },
      { new: true, upsert: true, runValidators: true }
    );

    res.json(settings);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET /api/settings/stats — public, returns real homepage stats
router.get('/stats', async (req, res) => {
  try {
    const University = require('../models/University');
    const Lead = require('../models/Lead');

    const [totalLeads, totalUniversities, totalProjects] = await Promise.all([
      Lead.countDocuments(),
      University.countDocuments(),
      Project.countDocuments({ isActive: true })
    ]);

    const confirmedLeads = await Lead.countDocuments({ status: 'confirmed' });

    res.json({
      studentsServed: totalLeads,
      universities: totalUniversities,
      projects: totalProjects,
      successRate: totalLeads > 0
        ? Math.round((confirmedLeads / totalLeads) * 100)
        : 100
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
