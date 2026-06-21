const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const resourceRoutes = require('./routes/resourceRoutes');

// Load env vars
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/resources', resourceRoutes);

app.get('/', (req, res) => {
    res.send('Student Resource Tracker API is running...');
});

// Connect to Database
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student_resource_tracker')
    .then(() => {
        console.log('MongoDB database connected successfully');
        app.listen(PORT, () => {
            console.log(`Express server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error(`Database connection error: ${error.message}`);
        process.exit(1);
    });
