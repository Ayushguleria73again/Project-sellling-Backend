const { validationResult } = require('express-validator');
const Lead = require('../models/Lead');
const SoldProject = require('../models/SoldProject');

exports.submitBooking = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { 
    projectId, universityId, collegeId, course, batch, 
    name, phone, email, message, deadline 
  } = req.body;

  try {
    // 1. Check if the project is already SOLD to this specific group
    const isSold = await SoldProject.findOne({
      projectId,
      universityId,
      collegeId,
      course,
      batch
    });

    if (isSold) {
      return res.status(400).json({ 
        message: 'This project is no longer available for your specific University/Batch as it has already been booked/sold.' 
      });
    }

    // 2. Additional check: maybe it's not "Sold" yet but there's an active lead? 
    // Usually we only block if SOLD, but we could warn. For now, following business rule: SoldProject blocks.

    // 3. Create Lead
    const newLead = new Lead({
      projectId, universityId, collegeId, course, batch,
      name, phone, email, message, deadline
    });

    await newLead.save();
    res.status(201).json({ message: 'Booking request submitted successfully! We will contact you soon.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getLeads = async (req, res) => {
  try {
    const leads = await Lead.find()
      .populate('projectId')
      .populate('universityId')
      .populate('collegeId')
      .sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateLeadStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const lead = await Lead.findById(req.params.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    lead.status = status;
    await lead.save();

    // If marked as 'closed', create SoldProject
    if (status === 'closed') {
      const alreadySold = await SoldProject.findOne({
        projectId: lead.projectId,
        universityId: lead.universityId,
        collegeId: lead.collegeId,
        course: lead.course,
        batch: lead.batch
      });

      if (!alreadySold) {
        const soldRecord = new SoldProject({
          projectId: lead.projectId,
          universityId: lead.universityId,
          collegeId: lead.collegeId,
          course: lead.course,
          batch: lead.batch,
          leadId: lead._id
        });
        await soldRecord.save();
      }
    }

    res.json(lead);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
