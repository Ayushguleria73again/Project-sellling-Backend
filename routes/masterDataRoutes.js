const express = require('express');
const router = express.Router();
const masterDataController = require('../controllers/masterDataController');

router.get('/universities', masterDataController.getUniversities);
router.get('/colleges/:universityId', masterDataController.getCollegesByUniversity);
router.get('/courses', masterDataController.getCourses);
router.get('/batches', masterDataController.getBatches);
router.post('/universities', masterDataController.createUniversity);
router.post('/colleges', masterDataController.createCollege);
router.delete('/universities/:id', masterDataController.deleteUniversity);
router.delete('/colleges/:id', masterDataController.deleteCollege);

module.exports = router;

