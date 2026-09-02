const mongoose = require('mongoose');

const experimentSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    researcherName: {
        type: String,
        required: true
    },
    gravityVector: {
        type: Number,
        default: -9.8
    },
    frequencyGHz: {
        type: Number
    },
    materialTested: {
        type: String
    },
    stabilityIndex: {
        type: Number,
        min: 0,
        max: 100
    },
    status: {
        type: String,
        enum: ['Stable Levitation', 'Field Collapse', 'In Progress']
    },
    notes: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Experiment', experimentSchema);
