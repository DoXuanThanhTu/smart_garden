require('dotenv').config();  // <── Load biến môi trường .env

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const apiRoutes = require('./routes/api');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use('/api', apiRoutes);
app.use(express.static("public"));

// ======= MongoDB Connection using ENV =========
const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI)
    .then(() => console.log("MongoDB connected!"))
    .catch(err => console.log("MongoDB error:", err));

// ======= Server listen using ENV =========
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
