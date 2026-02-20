const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const leadController = require('../controllers/leadController');

const auth = require('../middleware/authMiddleware');

router.post(
  '/book',
  [
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('phone').isMobilePhone().withMessage('Please provide a valid phone number'),
    body('name').notEmpty().withMessage('Name is required'),
  ],
  leadController.submitBooking
);
router.get('/', auth, leadController.getLeads);
router.patch('/:id/status', auth, leadController.updateLeadStatus);
 // Admin only

module.exports = router;
