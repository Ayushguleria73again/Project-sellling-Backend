const University = require('../models/University');
const College = require('../models/College');
const Course = require('../models/Course');
const Batch = require('../models/Batch');

exports.getUniversities = async (req, res) => {
  try {
    const universities = await University.find().sort({ name: 1 });
    res.json(universities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCollegesByUniversity = async (req, res) => {
  try {
    const colleges = await College.find({ universityId: req.params.universityId }).sort({ name: 1 });
    res.json(colleges);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ name: 1 });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBatches = async (req, res) => {
  try {
    const batches = await Batch.find().sort({ name: -1 });
    res.json(batches);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createUniversity = async (req, res) => {
  try {
    const university = new University(req.body);
    await university.save();
    res.status(201).json(university);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.createCollege = async (req, res) => {
  try {
    const college = new College(req.body);
    await college.save();
    res.status(201).json(college);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteUniversity = async (req, res) => {
  try {
    await College.deleteMany({ universityId: req.params.id });
    await University.findByIdAndDelete(req.params.id);
    res.json({ message: 'University and its colleges deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCollege = async (req, res) => {
  try {
    await College.findByIdAndDelete(req.params.id);
    res.json({ message: 'College deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

