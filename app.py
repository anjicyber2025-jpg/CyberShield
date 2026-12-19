from flask import Flask, request, jsonify
from flask_cors import CORS
from urllib.parse import urlparse
from datetime import datetime
import re

app = Flask(__name__)
CORS(app)


# -----------------------------
# HOME API
# -----------------------------
@app.route("/")
def home():
    return jsonify({
        "message": "CyberShield API is running",
        "status": "online"
    })


# -----------------------------
# DASHBOARD DATA
# -----------------------------
@app.route("/api/dashboard")
def dashboard():

    return jsonify({
        "threats_blocked": 1248,
        "scans_today": 387,
        "safe_devices": 24,
        "active_alerts": 7,
        "system_status": "Protected",
        "security_score": 92
    })


# -----------------------------
# URL THREAT SCANNER
# -----------------------------
@app.route("/api/scan", methods=["POST"])
def scan_url():

    data = request.get_json()

    if not data or "url" not in data:
        return jsonify({
            "error": "URL is required"
        }), 400

    url = data["url"].strip()

    if not url:
        return jsonify({
            "error": "Please enter a URL"
        }), 400

    # Add protocol if user didn't enter one
    if not url.startswith(("http://", "https://")):
        url_to_parse = "https://" + url
    else:
        url_to_parse = url

    parsed = urlparse(url_to_parse)
    domain = parsed.netloc.lower()

    suspicious_words = [
        "login",
        "verify",
        "verification",
        "secure",
        "account",
        "update",
        "password",
        "bank",
        "free",
        "winner",
        "claim",
        "gift"
    ]

    risky_extensions = [
        ".xyz",
        ".top",
        ".click",
        ".zip",
        ".tk",
        ".ml",
        ".ga",
        ".cf"
    ]

    score = 0
    reasons = []

    # -----------------------------
    # CHECK 1: HTTPS
    # -----------------------------
    if parsed.scheme != "https":
        score += 20
        reasons.append("Website does not use HTTPS")

    # -----------------------------
    # CHECK 2: IP ADDRESS
    # -----------------------------
    if re.match(r"^\d{1,3}(\.\d{1,3}){3}$", domain):
        score += 25
        reasons.append("URL uses an IP address instead of a domain")

    # -----------------------------
    # CHECK 3: SUSPICIOUS WORDS
    # -----------------------------
    found_words = []

    for word in suspicious_words:
        if word in url.lower():
            found_words.append(word)

    if found_words:
        score += min(len(found_words) * 8, 30)

        reasons.append(
            "Suspicious keywords detected: "
            + ", ".join(found_words)
        )

    # -----------------------------
    # CHECK 4: RISKY DOMAIN
    # -----------------------------
    for extension in risky_extensions:
        if domain.endswith(extension):
            score += 25
            reasons.append(
                f"Domain uses a commonly abused extension: {extension}"
            )
            break

    # -----------------------------
    # CHECK 5: URL LENGTH
    # -----------------------------
    if len(url) > 100:
        score += 15
        reasons.append("Unusually long URL")

    # -----------------------------
    # CHECK 6: MANY SUBDOMAINS
    # -----------------------------
    if domain.count(".") >= 3:
        score += 10
        reasons.append("Large number of subdomains detected")

    # Limit score
    score = min(score, 100)

    # -----------------------------
    # DETERMINE RESULT
    # -----------------------------
    if score >= 60:
        risk = "HIGH"
        status = "Dangerous"
        recommendation = "Do not open or enter personal information on this website."

    elif score >= 30:
        risk = "MEDIUM"
        status = "Suspicious"
        recommendation = "Proceed carefully and verify the website independently."

    else:
        risk = "LOW"
        status = "Likely Safe"
        recommendation = "No major indicators of phishing were detected."

    if not reasons:
        reasons.append("No major suspicious indicators detected")

    return jsonify({
        "url": url,
        "domain": domain,
        "risk_score": score,
        "risk_level": risk,
        "status": status,
        "reasons": reasons,
        "recommendation": recommendation,
        "scanned_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    })


# -----------------------------
# SECURITY ALERTS
# -----------------------------
@app.route("/api/alerts")
def alerts():

    return jsonify([
        {
            "type": "Phishing",
            "message": "Suspicious login page detected",
            "severity": "High",
            "time": "2 min ago"
        },
        {
            "type": "Malware",
            "message": "Malicious file blocked",
            "severity": "High",
            "time": "12 min ago"
        },
        {
            "type": "Network",
            "message": "Unusual network traffic detected",
            "severity": "Medium",
            "time": "25 min ago"
        },
        {
            "type": "Authentication",
            "message": "Multiple failed login attempts",
            "severity": "Medium",
            "time": "41 min ago"
        }
    ])


# -----------------------------
# START SERVER
# -----------------------------
if __name__ == "__main__":
    app.run(
        debug=True,
        host="127.0.0.1",
        port=5000
    )