
def generate_risk_report(rule_result, ml_result):

    # Get results from both detection systems
    rule_score = rule_result["risk_score"]
    ml_probability = ml_result["spam_probability"]

    # Combine the two scores
    final_score = round(
        (rule_score * 0.7) +
        (ml_probability * 0.3)
    )

    # Determine risk level
    if final_score >= 60:
        risk_level = "High"
    elif final_score >= 30:
        risk_level = "Medium"
    else:
        risk_level = "Low"

    # Collect warning signs
    warnings = rule_result["matched_patterns"]

    if rule_result["suspicious_urls"]:
        warnings.append("Suspicious URL detected")

    # Generate explanation
    if warnings:
        explanation = (
            "The message contains suspicious indicators: "
            + ", ".join(warnings)
        )
    else:
        explanation = (
            "No known rule-based warning signs were detected."
        )

    # Safety recommendations
    if risk_level == "High":
        recommendation = (
            "Do not click links or share personal information. "
            "Verify the message through official channels."
        )

    elif risk_level == "Medium":
        recommendation = (
            "Exercise caution. Verify the sender before "
            "taking any action."
        )

    else:
        recommendation = (
            "No strong warning signs were detected. "
            "Remain cautious with unexpected messages."
        )

    return {
        "risk_score": final_score,
        "risk_level": risk_level,
        "ml_prediction": ml_result["prediction"],
        "ml_spam_probability": ml_probability,
        "warning_signs": warnings,
        "explanation": explanation,
        "recommendation": recommendation
    }
