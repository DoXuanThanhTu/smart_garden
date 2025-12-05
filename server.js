require('dotenv').config();  // Load .env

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

// =========== MONGODB CONNECT ===============
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected!"))
    .catch(err => console.log("MongoDB error:", err));

// ==========================================
// =========== SIMPLE PING ROUTE  ============
app.get("/api/ping", (req, res) => {
    res.status(200).json({ status: "ok" });
});
// ==========================================

// =========== SERVER START ==================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);

    // Bắt đầu ping sau khi server chạy
    startSelfPing();
});

// =========== AUTO SELF-PING ================
function startSelfPing() {
    const SERVER_URL = process.env.SERVER_URL;

    if (!SERVER_URL) {
        console.log("SERVER_URL missing in .env → Self-ping disabled");
        return;
    }

    function doPing() {
        const delay = Math.floor(Math.random() * 6) + 10; // 10–15s

        fetch(`${SERVER_URL}/api/ping`)
            .then(() => console.log(`Self-ping OK (${delay}s)`))
            .catch(err => console.log("Self-ping error:", err.message));

        setTimeout(doPing, delay * 1000);
    }

    doPing();
}
