const express = require('express');
const dotenv = require('dotenv');
const methodOverride = require('method-override');
const path = require('path');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body parser
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Method override
app.use(methodOverride('_method'));

// Static folder
app.use(express.static(path.join(__dirname, 'public')));

// Define routes
const experimentRoutes = require('./routes/experimentRoutes');
const Experiment = require('./models/Experiment');

app.use('/experiments', experimentRoutes);

app.get('/', async (req, res, next) => {
    try {
        const recentExperiments = await Experiment.find().sort({ createdAt: -1 }).limit(5);
        res.render('index', { recentExperiments });
    } catch (err) {
        next(err);
    }
});

// 404 Handler
app.use((req, res, next) => {
    res.status(404).render('404');
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    const status = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(status).render('error', {
        message: err.message,
        error: process.env.NODE_ENV === 'production' ? {} : err
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
