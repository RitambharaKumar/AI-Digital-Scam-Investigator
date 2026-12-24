
import re
import ipaddress
from urllib.parse import urlparse

# Common URL shortening services
SHORTENERS = [
    "bit.ly",
    "tinyurl.com",
    "t.co",
    "is.gd",
    "cutt.ly",
    "rb.gy"
]

# Suspicious words commonly used in phishing URLs
SUSPICIOUS_WORDS = [
    "login",
    "verify",
    "update",
    "secure",
    "account",
    "bank",
    "password",
    "wallet",
    "kyc",
    "claim",
    "free",
    "share opt"
]


def analyze_url(url):

    url = url.strip()

    # Add scheme if missing
    if "://" not in url:
        url = "https://" + url

    parsed = urlparse(url)

    domain = parsed.hostname

    if not domain:
        return {
            "valid_url": False,
            "error": "Invalid URL or missing domain."
        }

    domain = domain.lower()

    warnings = []
    score = 0

    # Check HTTPS
    if parsed.scheme != "https":
        warnings.append("URL does not use HTTPS.")
        score += 15

    # Check IP address
    try:
        ipaddress.ip_address(domain)
        warnings.append("URL uses an IP address instead of a domain.")
        score += 30
    except ValueError:
        pass

    # Check URL shorteners
    if domain in SHORTENERS:
        warnings.append("URL uses a known shortening service.")
        score += 20

    # Check suspicious words
    found_words = [
        word for word in SUSPICIOUS_WORDS
        if word in domain or word in parsed.path.lower()
    ]

    if found_words:
        warnings.append(
            "Suspicious words found: " + ", ".join(found_words)
        )
        score += min(len(found_words) * 10, 30)

    # Check @ symbol in URL
    if "@" in parsed.netloc:
        warnings.append("URL contains an @ symbol in its authority section.")
        score += 25

    # Check excessive subdomains
    if len(domain.split(".")) > 3:
        warnings.append("URL contains multiple subdomains.")
        score += 10

    # Check punycode domain
    if "xn--" in domain:
        warnings.append("URL contains an internationalized punycode domain.")
        score += 20

    # Check unusually long URL
    if len(url) > 100:
        warnings.append("URL is unusually long.")
        score += 10

    score = min(score, 100)

    if score >= 60:
        risk = "High"
    elif score >= 30:
        risk = "Medium"
    else:
        risk = "Low"

    return {
        "valid_url": True,
        "url": url,
        "domain": domain,
        "risk_score": score,
        "risk_level": risk,
        "warnings": warnings,
        "recommendation": (
            "Avoid opening this link until independently verified."
            if risk != "Low"
            else "No strong warning signs detected. "
                 "This does not guarantee the website is safe."
        )
    }
