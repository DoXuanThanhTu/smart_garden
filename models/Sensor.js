const mongoose = require('mongoose');

const SensorSchema = new mongoose.Schema({
    deviceId: String,
    temp: Number,
    humidity: Number,
    soil: Number,
    pump: Boolean,
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Sensor", SensorSchema);
