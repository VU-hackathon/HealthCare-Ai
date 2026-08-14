# HealthOS

HealthOS is an AI-powered healthcare web application focused on **Medical Report Analysis**. Users can upload medical reports in PDF or image format, extract important health parameters, compare them against reference ranges, and receive easy-to-understand explanations of their results.

The system combines **rule-based medical reference logic with Google Gemini AI** to provide reliable structured analysis while still being able to explain unfamiliar or complex medical information.

> **Disclaimer:** HealthOS is an educational and informational tool. It is not a replacement for a qualified medical professional, diagnosis, or emergency medical care.

## Features

### Medical Report Analyzer

* Upload medical reports as **PDFs or images**
* Extract text from digital and scanned reports
* OCR support for image-based/scanned documents
* Identify important medical parameters such as:

  * Hemoglobin
  * Blood glucose
  * Cholesterol
  * Blood pressure
  * And other laboratory values
* Compare extracted values with appropriate reference ranges
* Classify values as:

  * Normal
  * Low
  * High
  * Urgent
* Provide plain-language explanations of abnormal results
* Highlight potentially important findings

### AI Health Assistant

* Chat with an AI health assistant
* Ask questions about uploaded medical reports
* Get explanations of medical terms and test results
* Use the user's available health context when generating responses
* Ask general health-related questions

### Health Dashboard

* View analyzed health information in one place
* Display important findings from recent reports
* Provide a simplified overview of the user's health data
* Generate AI-assisted insights from available results

### User Profile

Users can maintain relevant health information such as:

* Age
* Sex
* Height
* Weight
* Medical conditions
* Medications
* Previous report information

## AI Architecture

HealthOS uses a **hybrid analysis approach**.

### 1. Rule-Based Medical Reference System

Known medical parameters are processed using structured reference information.

For example:

```text
Parameter: Hemoglobin
Value: 10.2 g/dL
Reference range: stored reference data
Result: Low
```

This provides deterministic classification instead of asking an AI model to make every numerical decision.

### 2. Gemini AI

Google Gemini is used for tasks where natural-language reasoning and explanation are useful, including:

* Explaining medical results
* Generating understandable health insights
* Answering questions about reports
* Handling medical information that is not covered by the predefined reference data

This allows HealthOS to combine **structured data processing with AI reasoning**.

## Technology Stack

### Backend

* FastAPI
* Python
* SQLAlchemy
* PostgreSQL
* JWT authentication
* Google Gemini API
* Pypdf
* pdf2image
* Pytesseract / OCR

### Frontend

* React 19
* Vite
* React Router
* Tailwind CSS
* Lucide React

### Database

* PostgreSQL
* Neon PostgreSQL for the deployed environment

### Deployment

* **Frontend:** Vercel
* **Backend:** Render
* **Database:** Neon PostgreSQL

## Project Structure

```text
HealthOS/
│
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── auth.py
│   │   ├── ai_tools.py
│   │   └── routers/
│   │       ├── auth.py
│   │       ├── users.py
│   │       ├── reports.py
│   │       ├── chat.py
│   │       └── dashboard.py
│   │
│   ├── uploads/
│   ├── pyproject.toml
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   ├── components/
    │   ├── context/
    │   └── api/
    ├── package.json
    └── .env
```

## Environment Variables

### Backend

Create a `.env` file inside the `backend` directory:

```env
DATABASE_URL=your-postgresql-connection-string
SECRET_KEY=your-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440

GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=your-gemini-model
```

### Frontend

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=your-backend-api-url/api
```

For local development, this can be:

```env
VITE_API_URL=http://localhost:8000/api
```

## Local Development

### Backend

```bash
cd backend

pip install .
```

Run the FastAPI server:

```bash
uvicorn app.main:app --reload
```

The API will be available at:

```text
http://localhost:8000
```

FastAPI documentation:

```text
http://localhost:8000/docs
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173
```

## Production Deployment

### Frontend — Vercel

The React/Vite frontend is deployed using Vercel.

The frontend requires:

```env
VITE_API_URL=your-production-backend-url/api
```

### Backend — Render

The FastAPI backend is deployed using Render.

Build command:

```bash
pip install .
```

Start command:

```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

The backend requires the following environment variables:

```env
DATABASE_URL
SECRET_KEY
ALGORITHM
ACCESS_TOKEN_EXPIRE_MINUTES
GEMINI_API_KEY
GEMINI_MODEL
```

### Database — Neon

HealthOS uses PostgreSQL for persistent storage. The production database is hosted using Neon.

## How HealthOS Works

```text
User
 │
 ▼
Upload Medical Report
 │
 ▼
PDF/Image Processing
 │
 ▼
Text Extraction / OCR
 │
 ▼
Medical Parameter Extraction
 │
 ▼
Reference-Range Analysis
 │
 ├── Known Parameter ──► Rule-Based Classification
 │
 └── Complex/Unknown Information
              │
              ▼
         Gemini AI
              │
              ▼
       Explanation / Insight
              │
              ▼
        Health Dashboard
              │
              ▼
        AI Health Assistant
```

## Security

* Passwords are securely hashed
* JWT-based authentication is used for protected API routes
* Database credentials and API keys are stored in environment variables
* Sensitive environment files are not committed to the repository

## Future Improvements

Potential future improvements include:

* AI Emergency Triage
* Drug Interaction Checking
* Medical Image Analysis
* More comprehensive medical reference datasets
* Improved multilingual support
* Long-term health trend analysis
* Integration with wearable health devices
* More advanced personalized health recommendations

## Hackathon Track

**Track 2 — Healthcare AI**

### Primary Problem

**Medical Report Analyzer**

HealthOS aims to make medical reports easier to understand by combining structured medical reference data, automated report processing, and generative AI explanations.

## Team

Built as a hackathon project focused on applying AI to practical healthcare problems.
