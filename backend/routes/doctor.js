const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

router.post('/verify', (req, res) => res.json({ status: 'verified', badge: 'SJ-DR-0A' }));
router.get('/scan/:id', (req, res) => res.json({ name: 'Patient X', critical: 'Allergy: Peanuts' }));
router.post('/emergency-analyze', async (req, res) => {
    try {
        const analysis = await aiService.getEmergencyAnalysis(req.body);
        res.json(analysis);
    } catch (error) {
        res.status(500).json({ error: "Emergency Synthesis Error" });
    }
});

module.exports = router;
