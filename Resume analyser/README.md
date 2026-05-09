# AI Resume Analyzer

A simple web application that allows users to upload a resume (PDF) and receive AI-generated feedback including an overall score, strengths, weaknesses, missing areas, and improvement suggestions.

## Features

- Resume upload (PDF)
- Text extraction from PDF
- AI analysis using OpenAI GPT-3.5-turbo
- Structured feedback display

## Setup Instructions

1. Clone or download the repository.

2. Install dependencies:
   ```
   npm install
   ```

3. Set up Ollama for local AI:
   - Install Ollama from https://ollama.ai/
   - Run `ollama pull llama3.2` to download the model
   - Start Ollama server with `ollama serve` (runs on localhost:11434)

4. Run the server:
   ```
   npm start
   ```

5. Open your browser and go to `http://localhost:3000`

## Architecture / Flow

- **Frontend**: Static HTML, CSS, and JavaScript served from the `public` directory.
- **Backend**: Node.js with Express server handling file uploads and API calls.
- **File Upload**: Uses Multer to handle multipart form data.
- **Text Extraction**: Uses pdf-parse to extract text from PDF files.
- **AI Analysis**: Sends extracted text to OpenAI API with a structured prompt to get JSON feedback.

Flow:
1. User uploads PDF via form.
2. Server receives file, extracts text.
3. Sends text to OpenAI for analysis.
4. Parses JSON response and sends back to frontend.
5. Frontend displays the results.

## AI Tools / Models Used

- **Model**: Llama 3.2 via Ollama (local AI)
- **Purpose**: Generate structured feedback on resume content.
- **Prompt Used**:
  ```
  Analyze the following resume text and provide structured feedback in JSON format. The JSON should have exactly these keys: score (a number from 0 to 100), summary (a short string summarizing the candidate's profile), strengths (an array of strings listing key strengths), weaknesses (an array of strings listing areas for improvement), missing (an array of strings listing missing skills or sections), suggestions (an array of strings with suggestions to improve the resume).

  Resume Text:
  {resume_text}
  ```

## What Worked Well

- Simple and clean UI.
- Reliable text extraction from PDFs.
- Structured AI output ensures consistent results.

## Where AI Output Was Incorrect or Needed Manual Correction

- Sometimes the AI might not parse complex PDF layouts perfectly, leading to garbled text.
- AI scores and feedback are subjective; may not always align with human judgment.
- If the resume is very long, the AI might truncate or miss details.
- Manual verification: I tested with sample resumes and adjusted the prompt to ensure JSON output.

## Assumptions Made

- Ollama is installed and running with llama3.2 model.
- Resumes are in PDF format with extractable text.
- No authentication or security measures implemented (for simplicity).
- AI model responses are in valid JSON format.

## Limitations

- Only supports PDF files.
- Requires Ollama running locally for AI analysis.
- No persistent storage of uploads or results.
- Basic error handling.
- AI responses may vary in quality compared to cloud models.

## Improvements Possible with More Time

- Support for DOC/DOCX files.
- Job description matching.
- Section-wise scoring.
- PDF download of analysis.
- Better error handling and validation.
- User authentication.
- Database for storing analyses.
- Fine-tune the AI prompt for better accuracy.
- Add loading indicators and progress bars.