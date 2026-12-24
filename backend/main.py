from url_detector import analyze_url
from ai_explanation import generate_ai_explanation
from knowledge_retriever import retrieve_knowledge
from explanation_engine import generate_explanation
from risk_engine import generate_risk_report
from fastapi import FastAPI
from pydantic import BaseModel
from scam_detector import detect_scam
from url_detector import analyze_url
from ml_detector import predict_message

app = FastAPI(
    title="AI Digital Scam Investigator",
    description="AI-powered digital scam detection platform",
    version="1.0"
)


class ScamRequest(BaseModel):
    message: str


class URLRequest(BaseModel):
    url: str


@app.get("/")
def home():
    return {
        "message": "AI Scam Investigator Backend Running!"
    }


# Combined message investigation
@app.post("/analyze")
def analyze_scam(request: ScamRequest):

    message = request.message
    
    #Rule-based detection
    rule_result = detect_scam(message)
    #ML-based detection
    ml_result = predict_message(message)
    #combines risk assessment
    
    final_report = generate_risk_report(
        rule_result,
        ml_result
    )
    explanation = generate_explanation(
        rule_result,
        ml_result,
        final_report
    )
    
    knowledge_results = retrieve_knowledge(
       message,
       rule_result.get("categories", [])
    )
    
    ai_explanation = generate_ai_explanation(
       message,
       final_report,
       explanation,
       knowledge_results
    )

    return {
        "submitted_message": message,
        "investigation_report": final_report,
        "explainable_report": explanation,
        "knowledge_results": knowledge_results,
        "ai_explanation": ai_explanation
    }


# URL investigation
@app.post("/analyze-url")
def analyze_website(request: URLRequest):

    result = analyze_url(request.url)

    return {
        "submitted_url": request.url,
        "investigation": result
    }
