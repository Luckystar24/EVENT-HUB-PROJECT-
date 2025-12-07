const express = require('express');
const router = express.Router();
const registrationController = require('../controllers/registrationController');
const { verifyToken } = require('../middleware/authMiddleware');

// User routes
router.post('/', verifyToken, registrationController.createRegistration);
router.get('/mine', verifyToken, registrationController.getMyRegistrations);

// Admin route — view all registrations
router.get('/all', verifyToken, registrationController.getAllRegistrations);

module.exports = router;

