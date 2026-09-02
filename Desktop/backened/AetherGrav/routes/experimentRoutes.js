const express = require('express');
const router = express.Router();
const experimentController = require('../controllers/experimentController');

// Index (GET /experiments)
router.get('/', experimentController.getExperiments);

// New (GET /experiments/new)
router.get('/new', experimentController.newExperiment);

// Create (POST /experiments)
router.post('/', experimentController.createExperiment);

// Show (GET /experiments/:id)
router.get('/:id', experimentController.showExperiment);

// Edit (GET /experiments/:id/edit)
router.get('/:id/edit', experimentController.editExperiment);

// Update (PUT /experiments/:id)
router.put('/:id', experimentController.updateExperiment);

// Delete (DELETE /experiments/:id)
router.delete('/:id', experimentController.deleteExperiment);

module.exports = router;
