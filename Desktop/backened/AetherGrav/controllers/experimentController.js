const Experiment = require('../models/Experiment');

// Index (GET /experiments)
exports.getExperiments = async (req, res, next) => {
    try {
        const experiments = await Experiment.find({});
        res.render('experiments/index', { experiments });
    } catch (err) {
        next(err);
    }
};

// New (GET /experiments/new)
exports.newExperiment = (req, res) => {
    res.render('experiments/new');
};

// Create (POST /experiments)
exports.createExperiment = async (req, res, next) => {
    try {
        const { title, researcherName, stabilityIndex } = req.body;
        
        // Basic Validation
        if (!title || !researcherName) {
            res.status(400);
            throw new Error('Title and Researcher Name are required.');
        }
        if (stabilityIndex && Number(stabilityIndex) < 0) {
            res.status(400);
            throw new Error('Stability index cannot be negative.');
        }

        await Experiment.create(req.body);
        res.redirect('/experiments');
    } catch (err) {
        next(err);
    }
};

// Show (GET /experiments/:id)
exports.showExperiment = async (req, res, next) => {
    try {
        const experiment = await Experiment.findById(req.params.id);
        if (!experiment) {
            res.status(404);
            throw new Error('Experiment not found');
        }
        res.render('experiments/show', { experiment });
    } catch (err) {
        next(err);
    }
};

// Edit (GET /experiments/:id/edit)
exports.editExperiment = async (req, res, next) => {
    try {
        const experiment = await Experiment.findById(req.params.id);
        if (!experiment) {
            res.status(404);
            throw new Error('Experiment not found');
        }
        res.render('experiments/edit', { experiment });
    } catch (err) {
        next(err);
    }
};

// Update (PUT /experiments/:id)
exports.updateExperiment = async (req, res, next) => {
    try {
        const { title, researcherName, stabilityIndex } = req.body;
        
        // Basic Validation
        if (!title || !researcherName) {
            res.status(400);
            throw new Error('Title and Researcher Name are required.');
        }
        if (stabilityIndex && Number(stabilityIndex) < 0) {
            res.status(400);
            throw new Error('Stability index cannot be negative.');
        }

        const experiment = await Experiment.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!experiment) {
            res.status(404);
            throw new Error('Experiment not found');
        }
        res.redirect(`/experiments/${experiment._id}`);
    } catch (err) {
        next(err);
    }
};

// Delete (DELETE /experiments/:id)
exports.deleteExperiment = async (req, res, next) => {
    try {
        await Experiment.findByIdAndDelete(req.params.id);
        res.redirect('/experiments');
    } catch (err) {
        next(err);
    }
};
