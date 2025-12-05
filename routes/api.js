const express = require('express');
const router = express.Router();
const Sensor = require('../models/Sensor');
const Device = require('../models/Device');

// ======================== RECEIVE SENSOR DATA ========================
router.post('/upload', async (req, res) => {
    try {
        const { deviceId, temp, humidity, soil, pump } = req.body;

        await Sensor.create({ deviceId, temp, humidity, soil, pump });

        res.json({ status: "ok" });
    } catch (err) {
        res.status(500).json({ error: err.toString() });
    }
});

// ======================== CONTROL DEVICE ========================
router.post('/control/:deviceId', async (req, res) => {
    const { deviceId } = req.params;
    const { pump } = req.body; // true or false

    let device = await Device.findOne({ deviceId });

    if (!device) device = await Device.create({ deviceId });

    device.pumpState = pump;
    await device.save();

    res.json({ status: "updated", pump });
});

// ======================== GET CONTROL STATE ========================
router.get('/control/:deviceId', async (req, res) => {
    let device = await Device.findOne({ deviceId: req.params.deviceId });
    if (!device) device = await Device.create({ deviceId: req.params.deviceId });

    res.json({ pump: device.pumpState });
});

// ======================== DEVICE PING ========================
router.post('/ping', async (req, res) => {
    const { device } = req.body;

    let dev = await Device.findOne({ deviceId: device });
    if (!dev) dev = await Device.create({ deviceId: device });

    dev.lastPing = Date.now();
    await dev.save();

    res.json({ status: "alive" });
});
router.get('/last10/:deviceId', async (req, res) => {
    const { deviceId } = req.params;

    const data = await Sensor.find({ deviceId })
        .sort({ timestamp: -1 })
        .limit(10);

    res.json(data.reverse()); // đảo lại cho đúng thứ tự thời gian
});
module.exports = router;
