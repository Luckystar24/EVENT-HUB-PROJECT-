



const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedbackController');
const { verifyToken } = require('../middleware/authMiddleware');

// User feedback routes
router.post('/', verifyToken, feedbackController.createFeedback);

// Admin/Organizer routes
router.get('/', verifyToken, feedbackController.getAllFeedback);
router.get('/event/:eventId', verifyToken, feedbackController.getFeedbackByEvent);
router.get('/organizer', verifyToken, feedbackController.getFeedbackByOrganizer);

module.exports = router;
