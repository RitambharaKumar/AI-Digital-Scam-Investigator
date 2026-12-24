
def generate_explanation(rule_result, ml_result, final_report):

    findings = []

    categories = rule_result.get("categories", [])
    patterns = rule_result.get("matched_patterns", [])
    urls = rule_result.get("suspicious_urls", [])

    # Explain rule-based findings
    if categories:
        findings.append(
            "Possible scam categories detected: "
            + ", ".join(categories)
        )

    if patterns:
        findings.append(
            "Suspicious phrases found: "
            + ", ".join(patterns)
        )

    if urls:
        findings.append(
            "The message contains these URLs: "
            + ", ".join(urls)
        )

    # Explain machine learning result
    prediction = ml_result.get("prediction")
    probability = ml_result.get("spam_probability", 0)

    if prediction == "Spam":
        findings.append(
            f"The machine learning model classified "
            f"this message as spam with a score of {probability}%."
        )
    else:
        findings.append(
            f"The machine learning model classified "
            f"this message as non-spam. Its spam score was {probability}%."
        )

    if not findings:
        findings.append(
            "No suspicious indicators were identified by the current checks."
        )

    risk_level = final_report.get("risk_level", "Unknown")

    if risk_level == "High":
        summary = (
            "This message has multiple warning signs. "
            "Treat it as potentially dangerous."
        )
    elif risk_level == "Medium":
        summary = (
            "This message has some warning signs. "
            "Verify it before taking any action."
        )
    else:
        summary = (
            "The current checks found relatively few warning signs. "
            "This does not guarantee that the message is safe."
        )

    return {
        "summary": summary,
        "findings": findings,
        "risk_score_explanation": (
            "The risk score is a heuristic estimate based on "
            "rule-based indicators and the machine learning spam score. "
            "It is not a verified probability of fraud."
        ),
        "checks_performed": [
            "Suspicious phrase detection",
            "Scam category detection",
            "Machine learning spam classification",
            "Suspicious URL indicator detection"
        ],
        "limitations": [
            "The sender's identity has not been independently verified.",
            "Website reputation and live website content have not been checked.",
            "A low risk score does not guarantee that a message is safe."
        ],
        "recommendation": final_report.get("recommendation")
    }
