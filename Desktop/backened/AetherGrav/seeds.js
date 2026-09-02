const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Experiment = require('./models/Experiment');

// Load environment variables
dotenv.config();

const seedExperiments = [
    {
        title: 'Project Icarus',
        researcherName: 'Dr. Aris Thorne',
        gravityVector: -9.8,
        frequencyGHz: 42.50,
        materialTested: 'Element 115',
        stabilityIndex: 85,
        status: 'Stable Levitation',
        notes: 'Initial resonance achieved. Sustained levitation for 4 hours. Field stability optimal.'
    },
    {
        title: 'Project Daedalus',
        researcherName: 'Dr. E. Tyrell',
        gravityVector: -12.4,
        frequencyGHz: 55.20,
        materialTested: 'Bismuth-Alloy',
        stabilityIndex: 22,
        status: 'Field Collapse',
        notes: 'CRITICAL: Resonance cascade at 55.2GHz. Severe damage to testing chamber. Needs recalibration before next ignition.'
    },
    {
        title: 'Hyperion Array',
        researcherName: 'Dr. M. Sato',
        gravityVector: -5.5,
        frequencyGHz: 12.10,
        materialTested: 'Yttrium Barium Copper Oxide',
        stabilityIndex: 98,
        status: 'Stable Levitation',
        notes: 'Superconductor behaving perfectly within expected parameters. Cryogenic systems nominal.'
    },
    {
        title: 'Void Engine Prototype',
        researcherName: 'Cmdr. J. Vance',
        gravityVector: -15.0,
        frequencyGHz: 108.90,
        materialTested: 'Dark Matter Isotope',
        stabilityIndex: 45,
        status: 'In Progress',
        notes: 'Fluctuations detected in the containment field. Adjusting resonance frequency to compensate for gravity bleeding.'
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for Seeding...');
        
        await Experiment.deleteMany({});
        console.log('Old experiments purged.');

        await Experiment.insertMany(seedExperiments);
        console.log('Seed data inserted successfully!');

        process.exit(0);
    } catch (error) {
        console.error('Seeding Error:', error);
        process.exit(1);
    }
};

seedDB();
