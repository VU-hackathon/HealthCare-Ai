# HealthOS 🏥

**HealthOS** is an AI-powered personal health consultant web application designed to help users understand their medical reports, monitor important health indicators, identify potential health risks, and interact with an AI health assistant.

The system combines **rule-based medical reference analysis** with **Google Gemini AI** to provide understandable explanations while keeping the application useful even when an AI service is unavailable.

> **⚠️ Medical Disclaimer:** HealthOS is an educational and decision-support application. It is **not a replacement for a qualified doctor, diagnosis, or professional medical advice.** Users should consult healthcare professionals for medical decisions.

---

## 🚀 Live Deployment

### Frontend

**Vercel**

The React frontend is deployed on Vercel.

### Backend

**Render**

`https://healthos-5ore.onrender.com`

API base path:

`https://healthos-5ore.onrender.com/api`

### Database

**Neon PostgreSQL**

The production backend uses PostgreSQL hosted through Neon.

---

# ✨ Features

## 🔐 Authentication

* User registration
* User login
* JWT-based authentication
* Protected API endpoints
* Logout
* Persistent user data
* Authentication state maintained across refreshes

---

## 👤 User Profile

Users can maintain health-related information such as:

* Age
* Sex
* Height
* Weight
* Existing health conditions
* Medications

This information can be used as context for health analysis and AI conversations.

---

## 📄 Medical Report Analyzer

Users can upload medical reports and receive an analysis.

Supported report workflow includes:

* PDF report upload
* Image-based report processing
* PDF text extraction
* OCR fallback for image/scanned reports
* Extraction of relevant medical values
* Reference-range comparison
* Identification of abnormal values
* Health insights and warnings
* AI-generated explanations

The application attempts to make medical reports easier for users to understand.

---

## 📊 Health Dashboard

The dashboard provides a centralized overview of the user's health information.

It includes:

* Health score
* Health insights
* Report information
* Abnormal findings
* Risk-related information
* Recent health activity

The dashboard retrieves information from the backend and database rather than relying only on frontend state.

---

## 🤖 AI Health Assistant

HealthOS includes an AI-powered chat assistant.

The assistant can use relevant user health context to provide conversational explanations about:

* Medical reports
* Health indicators
* General health questions
* Previously analyzed information

The application integrates **Google Gemini** for AI-powered responses.

The AI layer is designed so that known/reference-based cases can be handled by application logic while Gemini can provide explanations and handle cases that require more flexible reasoning.

---

## 🚨 Health Risk Prediction

HealthOS includes a prediction endpoint that evaluates available health information and returns information such as:

* Risk level
* Risk score
* Warnings
* Explanatory message

The prediction system can use known medical reference rules and available health information to identify potentially concerning values.

---

## 💊 Drug Interaction Checker

HealthOS also includes a drug-interaction checking feature.

Users can provide medications and receive information about potential interactions.

This feature is intended as an informational safety layer and should not replace a doctor's or pharmacist's professional evaluation.

---

# 🧠 AI Architecture

HealthOS uses a **hybrid AI approach**.

Instead of sending every piece of data directly to an AI model, the application combines deterministic application logic with generative AI.

```text
Medical/User Data
       │
       ▼
┌─────────────────────┐
│ Rule-Based Analysis │
│ Reference Checking  │
└──────────┬──────────┘
           │
           ├──────────────► Known / Reference Case
           │                       │
           │                       ▼
           │                 Structured Result
           │
           ▼
     Unknown / Complex Case
           │
           ▼
     Google Gemini AI
           │
           ▼
    Explanation / Chat
```

### Why a hybrid approach?

A rule-based layer is useful for values that have known reference ranges because the application can consistently determine whether a value is outside the configured range.

Gemini is then used where natural-language explanation or more flexible reasoning is useful.

This approach also provides a fallback when the AI API is unavailable.

---

# 🏗️ System Architecture

```text
                    ┌──────────────────┐
                    │      User        │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │ React + Vite     │
                    │ Frontend         │
                    │ Vercel           │
                    └────────┬─────────┘
                             │ HTTPS / REST API
                             ▼
                    ┌──────────────────┐
                    │ FastAPI Backend  │
                    │ Render           │
                    └────────┬─────────┘
                             │
             ┌───────────────┼────────────────┐
             │               │                │
             ▼               ▼                ▼
      ┌────────────┐  ┌──────────────┐  ┌─────────────┐
      │ PostgreSQL │  │ Gemini AI    │  │ File/OCR    │
      │ Neon       │  │ Google       │  │ Processing  │
      └────────────┘  └──────────────┘  └─────────────┘
```

---

# 🛠️ Technology Stack

## Frontend

* React 19
* Vite
* React Router
* Tailwind CSS
* Lucide React

## Backend

* Python
* FastAPI
* SQLAlchemy
* Pydantic / Pydantic Settings
* Uvicorn
* JWT authentication
* Python-JOSE
* bcrypt
* python-multipart

## Medical Report Processing

* PyPDF
* PDF2Image
* Pillow
* Tesseract OCR
* PyTesseract

## AI

* Google Gemini
* Google GenAI Python SDK

## Database

* PostgreSQL
* Neon PostgreSQL
* SQLAlchemy ORM

## Deployment

* Vercel — Frontend
* Render — Backend
* Neon — PostgreSQL Database

---

# 📁 Project Structure

```text
Healthos-main/
│
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   │   ├── auth.py
│   │   │   ├── users.py
│   │   │   ├── reports.py
│   │   │   ├── chat.py
│   │   │   ├── dashboard.py
│   │   │   ├── triage.py
│   │   │   ├── drug_interactions.py
│   │   │   └── prediction.py
│   │   │
│   │   ├── ai_tools.py
│   │   ├── auth.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   └── main.py
│   │
│   ├── requirements.txt
│   ├── .env
│   └── ...
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   └── ...
│   │
│   ├── package.json
│   ├── vite.config.*
│   └── ...
│
├── README.md
└── ...
```

> File names can vary slightly depending on the final project state. The structure above represents the main architectural organization.

---

# 🔌 Backend API

The backend is organized using FastAPI routers.

Major API areas include:

| Module                   | Purpose                            |
| ------------------------ | ---------------------------------- |
| `/api/auth`              | Registration and authentication    |
| `/api/users`             | User/profile information           |
| `/api/reports`           | Medical report upload and analysis |
| `/api/dashboard`         | Dashboard health information       |
| `/api/chat`              | AI health assistant                |
| `/api/triage`            | Health/emergency triage            |
| `/api/drug-interactions` | Medication interaction checking    |
| `/api/prediction`        | Health risk prediction             |

FastAPI also provides interactive API documentation during development:

```text
http://127.0.0.1:8000/docs
```

---

# 🔑 Environment Variables

Sensitive credentials should **never be committed to GitHub**.

Create a `.env` file inside the backend directory.

Example:

```env
DATABASE_URL=your_neon_postgresql_connection_string

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_gemini_model

FIREWORKS_API_KEY=your_fireworks_api_key

SECRET_KEY=your_jwt_secret_key
```

Only include the variables actually required by the final configuration.

### Important

Add `.env` to `.gitignore`:

```gitignore
.env
*.db
__pycache__/
.venv/
```

Never put real API keys, database passwords, JWT secrets, or other credentials inside `README.md`.

---

# 💻 Local Development

## 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Healthos-main
```

---

# ⚙️ Backend Setup

Move into the backend:

```bash
cd backend
```

Create a virtual environment:

### Windows

```powershell
python -m venv .venv
```

Activate it:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```powershell
python -m pip install -r requirements.txt
```

Run the backend:

```powershell
uvicorn app.main:app --reload
```

The backend will normally be available at:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

---

# 🎨 Frontend Setup

Open another terminal and move to:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The Vite development server will provide the local frontend URL, normally:

```text
http://localhost:5173
```

---

# 🔗 Frontend API Configuration

The frontend uses an environment variable for the backend API URL.

Example:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

For production, configure it with the deployed Render backend:

```env
VITE_API_URL=https://healthos-5ore.onrender.com/api
```

---

# 🗄️ Database

HealthOS uses **PostgreSQL** for production data storage.

The deployed version uses **Neon PostgreSQL**.

SQLAlchemy provides the database abstraction layer between the FastAPI application and PostgreSQL.

The database stores application data such as:

* User accounts
* User profiles
* Medical reports
* Health analysis information
* Dashboard-related information
* Chat-related information where applicable

---

# 🔐 Authentication Flow

HealthOS uses JWT-based authentication.

```text
User
 │
 ├── Register
 │      │
 │      ▼
 │   Backend
 │      │
 │      ▼
 │   Database
 │
 └── Login
        │
        ▼
     Backend
        │
        ▼
    JWT Token
        │
        ▼
     Frontend
        │
        ▼
 Protected API Requests
```

Protected requests send the token through the `Authorization` header:

```text
Authorization: Bearer <access_token>
```

The backend validates the token before allowing access to protected resources.

---

# 📄 Medical Report Processing Flow

```text
Upload PDF/Image
       │
       ▼
Backend
       │
       ├── PDF text extraction
       │
       └── OCR for scanned/image reports
       │
       ▼
Extracted Medical Data
       │
       ▼
Reference/Rule Analysis
       │
       ├── Normal values
       ├── High values
       └── Low values
       │
       ▼
AI Explanation
       │
       ▼
Health Insights
       │
       ▼
Dashboard
```

---

# 🧪 Testing Performed

The deployed application was tested across the main user workflow.

The tested functionality includes:

* User signup
* User login
* Logout
* Dashboard access
* Profile update
* Medical report upload
* Medical report viewing
* Report analysis
* AI chat
* Page refresh persistence
* Data persistence after logout/login
* Frontend-to-backend communication
* Vercel-to-Render API communication
* CORS configuration

The production deployment successfully connected:

```text
Vercel → Render → Neon PostgreSQL
```

---

# 🌐 Deployment Architecture

HealthOS uses a separated frontend/backend deployment model.

```text
                    Internet
                       │
             ┌─────────┴─────────┐
             │                   │
             ▼                   ▼
        Vercel               Render
       Frontend              Backend
       React/Vite             FastAPI
             │                   │
             │      API          │
             └──────────────────►│
                                 │
                                 ▼
                          Neon PostgreSQL
```

### Vercel

Hosts the React frontend.

### Render

Hosts the FastAPI backend.

### Neon

Hosts the PostgreSQL production database.

### CORS

The backend is configured to allow communication between the frontend deployment and the backend API while also supporting local development.

---

# 🛡️ Security Considerations

The project includes several basic security mechanisms:

* JWT authentication
* Password hashing
* Protected API routes
* Environment variables for secrets
* CORS configuration
* Server-side authentication checks
* Database-backed user accounts

### Important Security Rule

Do not commit:

```text
.env
API keys
Database passwords
JWT secrets
Private credentials
```

If a database password or API key has accidentally been exposed, **rotate/revoke it** before publishing the repository.

---

# ⚡ Running the Complete Project

Start the backend first:

```powershell
cd backend
.venv\Scripts\Activate.ps1
uvicorn app.main:app --reload
```

Then start the frontend:

```powershell
cd frontend
npm install
npm run dev
```

Open the frontend in your browser and use the application normally.

---

# 🧩 Main Project Workflow

A typical HealthOS user journey is:

```text
1. Create Account
       ↓
2. Login
       ↓
3. Complete Profile
       ↓
4. Upload Medical Report
       ↓
5. Extract Report Data
       ↓
6. Analyze Health Values
       ↓
7. Generate Health Insights
       ↓
8. View Dashboard
       ↓
9. Ask AI Health Assistant
       ↓
10. Check Risk / Drug Interactions
```

---

# 🎯 Hackathon Problem

Understanding medical reports can be difficult for people without medical knowledge.

HealthOS aims to provide a single platform where users can:

* Store their health information
* Upload medical reports
* Understand abnormal results
* Monitor health-related indicators
* Receive AI-assisted explanations
* Check potential medication interactions
* Get preliminary risk information

The goal is to make health information more understandable and accessible while clearly keeping professional medical care as the final authority.

---

# 💡 Key Innovation

The main idea behind HealthOS is the combination of:

**Structured medical reference logic + AI-powered natural-language assistance**

Rather than treating the AI model as the only source of truth, the system can first process known medical information using application logic and then use generative AI to explain information in a more understandable way.

This creates a more structured workflow than a simple general-purpose chatbot.

---

# 🔮 Future Improvements

Possible future improvements include:

* More comprehensive medical reference ranges
* More robust medical report extraction
* Better OCR accuracy
* Improved multilingual support
* More advanced health trend visualization
* Integration with wearable devices
* Doctor/healthcare-provider collaboration
* More comprehensive drug interaction databases
* Improved emergency triage
* Stronger privacy and security controls
* Automated health-history trend analysis

---

# 👥 Team

**Project:** HealthOS

**Category:** Healthcare AI / Health Technology

Built as a hackathon project.

---

# 📜 License

This project is intended for educational and hackathon purposes.

Add an appropriate open-source license here if the project is going to be publicly distributed.

---

# ⚠️ Medical Disclaimer

HealthOS provides informational and AI-assisted health analysis only.

It does not provide a medical diagnosis and should not be used as a substitute for a qualified healthcare professional.

For serious, urgent, or emergency medical concerns, users should seek appropriate professional medical care immediately.
