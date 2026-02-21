const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const aiService = require('../services/aiService');

// Configure stable storage for medical blueprints
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/')
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
    }
});

const upload = multer({ storage: storage });

// Placeholder controllers
router.post('/register', (req, res) => res.json({ success: true, message: 'Identity Uplinked' }));

router.post('/upload-report', upload.array('files'), (req, res) => {
    console.log("Upload request received:", req.files ? req.files.length : 0, "files");
    if (!req.files || req.files.length === 0) {
        return res.status(400).json({ success: false, message: "No files uploaded" });
    }
    const savedFiles = req.files.map(file => ({
        name: file.originalname,
        url: `http://127.0.0.1:5001/uploads/${file.filename}`,
        id: file.filename,
        type: path.extname(file.originalname).substring(1).toUpperCase()
    }));
    res.json({ success: true, files: savedFiles });
});

router.get('/profile', (req, res) => res.json({ name: 'John Doe', bloodGroup: 'O+' }));

// In-memory store for synthesis results (Simulated DB)
const analysisStore = new Map();

router.post('/synthesize', async (req, res) => {
    try {
        const { files, patientId } = req.body;
        const analysis = await aiService.generateEntireSummary(files);

        // Save to store for doctor retrieval
        if (patientId) {
            analysisStore.set(patientId, analysis);
        }

        res.json(analysis);
    } catch (error) {
        res.status(500).json({ error: 'AI Synthesis failed' });
    }
});

router.get('/analysis/:id', (req, res) => {
    const analysis = analysisStore.get(req.params.id);
    if (!analysis) {
        return res.status(404).json({ error: 'Analysis not found' });
    }
    res.json(analysis);
});

module.exports = router;
