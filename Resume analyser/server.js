const express = require('express');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const axios = require('axios');
const fs = require('fs');
require('dotenv').config();

const app = express();
const port = 3000;

// Middleware
app.use(express.static('public'));
app.use(express.json());

// Multer setup for file upload
const upload = multer({ dest: 'uploads/' });

// Ensure uploads directory exists
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Route to handle resume upload
app.post('/upload', upload.single('resume'), async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Extract text from PDF
    const dataBuffer = fs.readFileSync(file.path);
    const data = await pdfParse(dataBuffer);
    const resumeText = data.text;

    // Clean up uploaded file
    fs.unlinkSync(file.path);

    // AI Analysis
    const prompt = `Analyze the following resume text and provide structured feedback in JSON format. The JSON should have exactly these keys: score (a number from 0 to 100), summary (a short string summarizing the candidate's profile), strengths (an array of strings listing key strengths), weaknesses (an array of strings listing areas for improvement), missing (an array of strings listing missing skills or sections), suggestions (an array of strings with suggestions to improve the resume).

Resume Text:
${resumeText}`;

    let analysis;
    try {
      console.log('Sending request to Ollama...');
      const ollamaResponse = await axios.post('http://localhost:11434/api/generate', {
        model: 'llama3.2',
        prompt: prompt,
        stream: false
      }, { timeout: 60000 });

      console.log('Ollama response received:', ollamaResponse.data.response.substring(0, 100));
      const analysisText = ollamaResponse.data.response.trim();
      analysis = JSON.parse(analysisText);
      console.log('JSON parsed successfully');
    } catch (aiError) {
      console.error('AI Error Details:', aiError.message);
      console.error('Error Code:', aiError.code);
      if (aiError.response) {
        console.error('Response Status:', aiError.response.status);
        console.error('Response Data:', aiError.response.data);
      }
      return res.status(500).json({ error: 'AI analysis failed. Please ensure Ollama is running with llama3.2 model.' });
    }

    res.json(analysis);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});