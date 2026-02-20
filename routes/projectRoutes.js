const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');

const auth = require('../middleware/authMiddleware');

router.get('/', projectController.getProjects);
router.get('/:id', projectController.getProjectById);

// Admin Protected Routes
router.post('/', auth, projectController.createProject);
router.put('/:id', auth, projectController.updateProject);
router.delete('/:id', auth, projectController.deleteProject);

module.exports = router;
