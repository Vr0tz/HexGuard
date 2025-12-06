const express = require('express');
const multer = require('multer');
const cors = require('cors');
const crypto = require('crypto');
const axios = require('axios');
const FormData = require('form-data');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('HexGuard API is running. use /scan to upload files.');
});

// Multer setup for memory storage
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 650 * 1024 * 1024 }, // 650MB limit (VirusTotal's actual limit)
});

const VT_API_URL = 'https://www.virustotal.com/api/v3';

// Utility to calculate SHA256
const calculateSHA256 = (buffer) => {
    return crypto.createHash('sha256').update(buffer).digest('hex');
};

// Scan Endpoint
app.post('/scan', upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const apiKey = process.env.VT_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: 'Server configuration error: Missing API Key' });
        }

        const fileBuffer = req.file.buffer;
        const fileHash = calculateSHA256(fileBuffer);

        console.log(`Processing file: ${req.file.originalname}, Hash: ${fileHash}`);

        // 1. Check if analysis exists for this hash
        try {
            const fileReport = await axios.get(`${VT_API_URL}/files/${fileHash}`, {
                headers: { 'x-apikey': apiKey }
            });
            console.log('File found in VT database.');
            return res.json(fileReport.data);
        } catch (error) {
            if (error.response && error.response.status !== 404) {
                console.error('Error checking file hash:', error.message);
                throw error; // Rethrow if it's not a 404
            }
            console.log('File not found in VT, uploading...');
        }

        // 2. If not found, upload the file
        const formData = new FormData();
        formData.append('file', fileBuffer, req.file.originalname);

        const uploadResponse = await axios.post(`${VT_API_URL}/files`, formData, {
            headers: {
                'x-apikey': apiKey,
                ...formData.getHeaders()
            }
        });

        const analysisId = uploadResponse.data.data.id;
        console.log(`File uploaded, Analysis ID: ${analysisId}`);

        // 3. Poll for results (simple implementation: wait or just return analysis link/id)
        // For a better UX, we'll return the analysis ID and let the frontend poll, or poll briefly here.
        // Let's poll once after a short delay, but ideally frontend should handle long-running polling.
        // For this task, we'll return the analysis ID to the frontend to poll the /analyses endpoint.

        return res.json({
            message: 'File uploaded for scanning',
            analysis_id: analysisId,
            status: 'queued'
        });

    } catch (error) {
        console.error('Scan error:', error.response ? error.response.data : error.message);
        res.status(500).json({ error: 'Failed to process file' });
    }
});

// Endpoint to lookup file by hash
app.post('/lookup-hash', async (req, res) => {
    try {
        const apiKey = process.env.VT_API_KEY;
        const { hash } = req.body;

        if (!hash) {
            return res.status(400).json({ error: 'Hash is required' });
        }

        if (!apiKey) {
            return res.status(500).json({ error: 'Server configuration error: Missing API Key' });
        }

        console.log(`Looking up hash: ${hash}`);

        const response = await axios.get(`${VT_API_URL}/files/${hash}`, {
            headers: { 'x-apikey': apiKey }
        });

        res.json(response.data);
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(404).json({ error: 'Hash not found in VirusTotal database' });
        }
        console.error('Hash lookup error:', error.message);
        res.status(500).json({ error: 'Failed to lookup hash' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Error handling middleware for multer
app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ error: 'File is too large. Maximum size is 650MB.' });
        }
    }
    console.error('Server error:', err);
    res.status(500).json({ error: err.message || 'An error occurred' });
});
