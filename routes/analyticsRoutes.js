const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Project = require('../models/Project');
const Lead = require('../models/Lead');

// GET /api/analytics/overview — aggregated dashboard stats
router.get('/overview', auth, async (req, res) => {
  try {
    // All projects
    const projects = await Project.find({}, 'title category viewCount isActive createdAt').lean();

    // All leads with project info
    const leads = await Lead.find({})
      .populate('projectId', 'title category')
      .lean();

    // Views per project (top 10)
    const viewsByProject = projects
      .filter(p => p.viewCount > 0)
      .sort((a, b) => b.viewCount - a.viewCount)
      .slice(0, 10)
      .map(p => ({ title: p.title, views: p.viewCount }));

    // Bookings per project
    const bookingCounts = {};
    leads.forEach(l => {
      const title = l.projectId?.title || 'Unknown';
      bookingCounts[title] = (bookingCounts[title] || 0) + 1;
    });
    const bookingsByProject = Object.entries(bookingCounts)
      .map(([title, count]) => ({ title, bookings: count }))
      .sort((a, b) => b.bookings - a.bookings)
      .slice(0, 10);

    // Category breakdown
    const categoryCounts = {};
    projects.forEach(p => {
      const cat = p.category || 'Uncategorized';
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });
    const categoryBreakdown = Object.entries(categoryCounts)
      .map(([category, count]) => ({ category, count }));

    // Lead status breakdown
    const statusCounts = { new: 0, contacted: 0, confirmed: 0, cancelled: 0, rejected: 0 };
    leads.forEach(l => {
      if (statusCounts[l.status] !== undefined) statusCounts[l.status]++;
    });

    // Monthly bookings (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    const monthlyBookings = {};
    leads
      .filter(l => new Date(l.createdAt) >= sixMonthsAgo)
      .forEach(l => {
        const month = new Date(l.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
        monthlyBookings[month] = (monthlyBookings[month] || 0) + 1;
      });

    res.json({
      totals: {
        projects: projects.length,
        activeProjects: projects.filter(p => p.isActive).length,
        totalViews: projects.reduce((sum, p) => sum + (p.viewCount || 0), 0),
        totalLeads: leads.length,
        confirmedLeads: statusCounts.confirmed,
        conversionRate: leads.length > 0
          ? ((statusCounts.confirmed / leads.length) * 100).toFixed(1)
          : '0.0'
      },
      viewsByProject,
      bookingsByProject,
      categoryBreakdown,
      statusBreakdown: statusCounts,
      monthlyBookings
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

module.exports = router;
