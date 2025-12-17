const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/service.controller');

// Create service
router.post('/', serviceController.createService);

// Get all services
router.get('/', serviceController.getServices);

module.exports = router;
