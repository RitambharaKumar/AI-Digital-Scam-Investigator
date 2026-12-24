
import re

# Suspicious patterns used for initial detection

SCAM_PATTERNS = {
    "Prize/Lottery Scam": [
        "you won",
        "congratulations",
        "lucky winner",
        "claim your prize",
        "lottery winner",
        "cash prize"
    ],

    "Banking/KYC Scam": [
        "verify your account",
        "update your kyc",
        "account blocked",
        "bank account suspended",
        "share your otp",
        "confirm your bank details"
    ],

    "Phishing Attempt": [
        "click here",
        "login immediately",
        "verify your password",
        "confirm your identity",
        "update your password"
    ],

    "Urgency/Threat Scam": [
        "act immediately",
        "urgent action required",
        "account will be closed",
        "within 24 hours",
        "final warning",
        "legal action"
    ]
}


def detect_scam(message):

    text = message.lower()

    matched_patterns = []
    categories = []

    # Check suspicious patterns
    for category, keywords in SCAM_PATTERNS.items():

        found = [
            keyword for keyword in keywords
            if keyword in text
        ]

        if found:
            categories.append(category)
            matched_patterns.extend(found)

    # Check suspicious URLs
    urls = re.findall(r'https?://\S+|www\.\S+', text)

    # Calculate risk score
    score = min(
        len(matched_patterns) * 15 + len(urls) * 20,
        100
    )

    if score >= 60:
        risk_level = "High"
    elif score >= 30:
        risk_level = "Medium"
    else:
        risk_level = "Low"

    # Generate explanation
    if matched_patterns:
        explanation = (
            "Suspicious patterns detected: "
            + ", ".join(matched_patterns)
        )
    else:
        explanation = "No known suspicious patterns detected."

    # Recommendations
    if risk_level == "High":
        recommendation = (
            "Do not click links or share OTP, passwords "
            "or banking information. Verify through official channels."
        )
    elif risk_level == "Medium":
        recommendation = (
            "Be cautious. Verify the sender and information "
            "before taking any action."
        )
    else:
        recommendation = (
            "No strong warning signs were detected. "
            "Still verify unexpected messages independently."
        )

    return {
        "risk_score": score,
        "risk_level": risk_level,
        "categories": categories,
        "matched_patterns": matched_patterns,
        "suspicious_urls": urls,
        "explanation": explanation,
        "recommendation": recommendation
    }
