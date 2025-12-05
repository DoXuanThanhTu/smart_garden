const mongoose = require('mongoose');

const DeviceSchema = new mongoose.Schema({
    deviceId: String,
    pumpState: { type: Boolean, default: false },
    lastPing: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Device", DeviceSchema);
