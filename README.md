# AI Digital Scam Investigator — ScamShield AI

An AI-powered web application that helps users identify potentially fraudulent messages and suspicious URLs through machine learning, rule-based detection, risk analysis, and explainable AI.

##  About the Project

Online scams, phishing messages, and fraudulent websites are becoming increasingly common. Many users struggle to identify suspicious links and messages before sharing sensitive information.

**ScamShield AI** aims to make digital safety easier by analyzing suspicious messages and URLs, identifying potential warning signs, and presenting understandable investigation reports.

The project combines machine learning and rule-based techniques to provide users with an initial assessment of potential digital threats.

##  Features

- **Scam Message Detection:** Analyzes text messages to identify potential scam indicators.
- **Machine Learning Classification:** Uses a trained machine learning model to classify messages as Spam or Ham.
- **URL Investigation:** Checks URLs for suspicious patterns and potentially unsafe characteristics.
- **Risk Assessment:** Generates a risk score and risk level based on detection results.
- **Explainable Reports:** Explains why a message or URL may be suspicious.
- **AI-Powered Explanations:** Uses the Groq API for additional explanations when configured and available.
- **Knowledge Base:** Retrieves relevant cybersecurity information based on detected scam categories.
- **Investigation History:** Stores message investigations locally using SQLite.
- **Interactive Dashboard:** Provides a React-based interface for accessing investigation features.

##  Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Python, FastAPI |
| Machine Learning | Scikit-learn |
| Data Processing | Pandas |
| NLP | TF-IDF Vectorization |
| Classification | Logistic Regression |
| Database | SQLite |
| AI Integration | Groq API |
| API Communication | REST API |

##  Project Structure

```text
AI-Digital-Scam-Investigator/
│
├── backend/
│   ├── main.py
│   ├── scam_detector.py
│   ├── url_detector.py
│   ├── ml_detector.py
│   ├── train_model.py
│   ├── risk_engine.py
│   ├── explanation_engine.py
│   ├── ai_explanation.py
│   ├── knowledge_retriever.py
│   ├── database.py
│   ├── knowledge_base.json
│   ├── spam_classifier.joblib
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── .env.example
├── .gitignore
└── README.md
```

*Note: The project structure may evolve as new features are added.*

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Python 3.10 or later
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/AI-Digital-Scam-Investigator.git
```

```bash
cd AI-Digital-Scam-Investigator
```

Replace `YOUR-USERNAME` with your GitHub username.

### 2. Set Up the Backend

Open a terminal and navigate to the backend:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

If the trained model file is not present, train it:

```bash
python train_model.py
```

Start the FastAPI server:

```bash
python -m uvicorn main:app --reload
```

Backend URL:

`http://127.0.0.1:8000`

Interactive API documentation:

`http://127.0.0.1:8000/docs`

### 3. Set Up the Frontend

Open a second terminal:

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

Frontend URL:

`http://localhost:5173`

Make sure both the backend and frontend servers are running while using the application.

##  API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Checks backend availability |
| POST | `/analyze` | Analyzes a suspicious message |
| POST | `/analyze-url` | Investigates a URL |
| GET | `/history` | Retrieves investigation history |
| GET | `/history/{investigation_id}` | Retrieves a specific investigation |

##  How It Works

The application uses multiple analysis stages:

1. **Input Collection:** The user submits a suspicious message or URL.
2. **Rule-Based Detection:** The system checks for known suspicious words, patterns, and indicators.
3. **Machine Learning Analysis:** The message classifier predicts whether the message resembles spam or legitimate text.
4. **Risk Assessment:** The results are combined to generate a risk score and risk category.
5. **Explanation Generation:** The system provides understandable reasons behind the assessment.
6. **Knowledge Retrieval:** Relevant cybersecurity information is retrieved from the knowledge base.
7. **Report Generation:** The final investigation report is presented to the user.

##  Security and Limitations

ScamShield AI is an educational cybersecurity prototype and should not be treated as a guaranteed fraud-detection system.

- The machine learning model is trained on the UCI SMS Spam Collection dataset and is not a universal fraud detector.
- Rule-based detection relies on predefined patterns and keywords.
- URL analysis currently uses local pattern-based checks and does not verify live website reputation.
- Risk scores are heuristic estimates and are not calibrated probabilities of fraud.
- Knowledge retrieval currently uses keyword matching.
- AI-generated explanations depend on the availability and configuration of the Groq API.
- Investigation history is stored locally in SQLite.
- The current prototype does not provide user authentication or production-grade access controls.

**Important:** A low-risk result does not guarantee that a message or website is safe. Never share passwords, OTPs, banking credentials, or other sensitive information with suspicious sources.

##  Future Improvements

- Integration with real-time URL reputation services.
- Improved machine learning models trained on diverse scam datasets.
- Semantic search and advanced Retrieval-Augmented Generation (RAG).
- Multilingual scam detection.
- User authentication and secure investigation history.
- Browser extension for suspicious link checking.
- Improved explainability and threat intelligence integration.

##  Project Goal

The goal of ScamShield AI is to explore how artificial intelligence and machine learning can support cybersecurity awareness and help users make safer decisions online.

This project is being developed as a learning-oriented initiative in AI, machine learning, and cybersecurity.

##  License

This project is intended for educational and research purposes. A formal open-source license can be added when the repository is ready for public distribution.
