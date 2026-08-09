#  ScamShield

### AI-Powered Scam Awareness & Detection Tool

ScamShield is an AI-powered web application that analyzes suspicious messages and helps users understand potential scam indicators, social-engineering tactics, and recommended safety actions.

##  Live Demo

**Frontend:** https://scamshield-eta.vercel.app/

**Backend API:** https://scamshield-o5qa.onrender.com/

##  Why ScamShield?

Scammers frequently use urgency, fear, fake rewards, authority, pressure, and trust to manipulate victims.

Instead of simply asking whether a message is a scam, ScamShield provides an explainable analysis:

*  Risk score
*  Threat level
*  Red flags
*  Explanation
*  Manipulation tactic
*  Recommended actions
*  Likely scam type

##  Features

* AI-powered suspicious-content analysis
* Risk scoring from 0–100
* LOW / MEDIUM / HIGH classification
* Red-flag detection
* Scam-type identification
* Social-engineering tactic detection
* Explainable results
* Practical safety recommendations
* Quick scam scenarios
* Secure backend API architecture
* Live deployment

##  AI Pipeline

```text
User Input
    ↓
React Frontend
    ↓
FastAPI Backend
    ↓
Groq API
    ↓
Llama 3.3 70B
    ↓
Structured JSON Analysis
    ↓
React Results Dashboard
```

##  Tech Stack

### Frontend

* React
* Vite
* JavaScript
* CSS

### Backend

* Python
* FastAPI
* Uvicorn
* Pydantic

### AI

* Groq API
* Llama 3.3 70B Versatile

### Deployment

* Vercel
* Render

##  Project Structure

```text
scamshield/
│
├── backend/
│   ├── main.py
│   ├── ai.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── .gitignore
```

> API credentials should be stored in environment variables and should never be committed to GitHub.

##  Environment Variables

Backend:

```text
GROQ_API_KEY=your_api_key
```

Frontend:

```text
VITE_API_URL=http://127.0.0.1:8000
```

For production, the frontend API URL points to the deployed backend.

##  Local Development

### Backend

```bash
cd backend

python -m venv .venv

# Windows
.venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

The backend will run on:

```text
http://127.0.0.1:8000
```

##  Disclaimer

ScamShield is an AI-assisted awareness tool and does not guarantee that content is fraudulent or legitimate.

Users should independently verify suspicious information and should never share passwords, OTPs, PINs, or other sensitive credentials.

##  Future Scope

* URL reputation analysis
* Browser extension
* Email analysis
* Multilingual scam detection
* Mobile application
* Scam intelligence database
* Voice scam analysis
* Hybrid AI + rule-based detection

---

