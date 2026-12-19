// CyberShield GitHub Pages edition
// This static version performs URL checks in the browser. It does not call Flask.

const DEMO_DASHBOARD = {
    threats_blocked: 1248,
    scans_today: 387,
    safe_devices: 24,
    active_alerts: 7,
    security_score: 92
};

const DEMO_ALERTS = [
    { type: "Phishing", message: "Example suspicious login page detected", severity: "High", time: "Demo event" },
    { type: "Malware", message: "Example malicious-file alert", severity: "High", time: "Demo event" },
    { type: "Network", message: "Example unusual network-traffic alert", severity: "Medium", time: "Demo event" },
    { type: "Authentication", message: "Example failed-login alert", severity: "Medium", time: "Demo event" }
];

function loadDashboard() {
    document.getElementById("threatsBlocked").textContent = DEMO_DASHBOARD.threats_blocked.toLocaleString();
    document.getElementById("scansToday").textContent = DEMO_DASHBOARD.scans_today.toLocaleString();
    document.getElementById("safeDevices").textContent = DEMO_DASHBOARD.safe_devices;
    document.getElementById("activeAlerts").textContent = DEMO_DASHBOARD.active_alerts;
    document.getElementById("securityScore").textContent = DEMO_DASHBOARD.security_score;
    document.getElementById("scoreProgress").style.width = `${DEMO_DASHBOARD.security_score}%`;
}

function showSection(sectionName) {
    document.querySelectorAll(".page-section").forEach(section => section.classList.remove("active-section"));
    const selected = document.getElementById(sectionName);
    if (selected) selected.classList.add("active-section");

    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    const titles = {
        dashboard: "Security Dashboard",
        scanner: "URL Threat Scanner",
        alerts: "Security Alerts (Demo)",
        network: "Network Monitor (Simulation)"
    };
    document.getElementById("page-title").textContent = titles[sectionName] || "CyberShield";

    document.querySelectorAll(".nav-item").forEach(item => {
        const action = item.getAttribute("onclick") || "";
        if (action.includes(`'${sectionName}'`)) item.classList.add("active");
    });
}

function quickScan() {
    const value = document.getElementById("quickUrl").value.trim();
    if (!value) {
        alert("Please enter a URL first.");
        return;
    }
    document.getElementById("urlInput").value = value;
    showSection("scanner");
    scanURL();
}

function analyzeUrl(input) {
    let normalized = input.trim();
    if (!/^https?:\/\//i.test(normalized)) normalized = `https://${normalized}`;

    let parsed;
    try {
        parsed = new URL(normalized);
    } catch {
        throw new Error("Please enter a valid website URL, such as example.com.");
    }

    if (!parsed.hostname || !parsed.hostname.includes(".")) {
        throw new Error("Please enter a valid domain name, such as example.com.");
    }

    const url = input.trim();
    const domain = parsed.hostname.toLowerCase();
    const suspiciousWords = ["login", "verify", "verification", "secure", "account", "update", "password", "bank", "free", "winner", "claim", "gift"];
    const riskyExtensions = [".xyz", ".top", ".click", ".zip", ".tk", ".ml", ".ga", ".cf"];
    let score = 0;
    const reasons = [];

    if (parsed.protocol !== "https:") {
        score += 20;
        reasons.push("Website does not use HTTPS");
    }

    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(domain)) {
        score += 25;
        reasons.push("URL uses an IP address instead of a domain");
    }

    const foundWords = suspiciousWords.filter(word => url.toLowerCase().includes(word));
    if (foundWords.length) {
        score += Math.min(foundWords.length * 8, 30);
        reasons.push(`Suspicious keywords detected: ${foundWords.join(", ")}`);
    }

    const riskyExtension = riskyExtensions.find(extension => domain.endsWith(extension));
    if (riskyExtension) {
        score += 25;
        reasons.push(`Domain uses a commonly abused extension: ${riskyExtension}`);
    }

    if (url.length > 100) {
        score += 15;
        reasons.push("Unusually long URL");
    }

    if (domain.split(".").length - 1 >= 3) {
        score += 10;
        reasons.push("Large number of subdomains detected");
    }

    score = Math.min(score, 100);
    let riskLevel, status, recommendation;
    if (score >= 60) {
        riskLevel = "HIGH";
        status = "Dangerous";
        recommendation = "Do not open or enter personal information on this website.";
    } else if (score >= 30) {
        riskLevel = "MEDIUM";
        status = "Suspicious";
        recommendation = "Proceed carefully and verify the website independently.";
    } else {
        riskLevel = "LOW";
        status = "Likely Safe";
        recommendation = "No major indicators of phishing were detected. This is not a guarantee that the site is safe.";
    }

    if (!reasons.length) reasons.push("No major suspicious indicators detected by these basic checks");
    return { domain, risk_score: score, risk_level: riskLevel, status, reasons, recommendation };
}

function scanURL() {
    const input = document.getElementById("urlInput").value.trim();
    if (!input) {
        alert("Please enter a website URL.");
        return;
    }

    const loading = document.getElementById("scanLoading");
    const result = document.getElementById("scanResult");
    loading.classList.remove("hidden");
    result.classList.add("hidden");

    // Small delay to preserve the original scanning animation.
    window.setTimeout(() => {
        try {
            const data = analyzeUrl(input);
            displayScanResult(data);
        } catch (error) {
            alert(error.message);
        } finally {
            loading.classList.add("hidden");
        }
    }, 350);
}

function displayScanResult(data) {
    const result = document.getElementById("scanResult");
    result.classList.remove("hidden");
    document.getElementById("resultStatus").textContent = data.status;
    document.getElementById("resultDomain").textContent = data.domain;
    document.getElementById("riskScore").textContent = data.risk_score;
    document.getElementById("recommendation").textContent = data.recommendation;

    const riskBar = document.getElementById("riskBar");
    riskBar.style.width = `${data.risk_score}%`;
    const riskColor = data.risk_level === "HIGH" ? "#ff4567" : data.risk_level === "MEDIUM" ? "#ffb020" : "#22c55e";
    riskBar.style.background = riskColor;
    document.getElementById("resultStatus").style.color = riskColor;

    const reasons = document.getElementById("reasons");
    reasons.replaceChildren();
    data.reasons.forEach(reason => {
        const item = document.createElement("div");
        item.className = "reason";
        item.textContent = `⚠️ ${reason}`;
        reasons.appendChild(item);
    });
}

function loadAlerts() {
    const container = document.getElementById("alertsContainer");
    container.replaceChildren();
    DEMO_ALERTS.forEach(item => {
        const alert = document.createElement("div");
        alert.className = "alert";
        const left = document.createElement("div");
        left.className = "alert-left";
        const icon = document.createElement("div");
        icon.className = "alert-icon";
        icon.textContent = "🚨";
        const details = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = item.type;
        const message = document.createElement("p");
        message.textContent = `${item.message} • ${item.time}`;
        details.append(title, message);
        left.append(icon, details);
        const severity = document.createElement("span");
        severity.className = `severity ${item.severity.toLowerCase()}`;
        severity.textContent = item.severity;
        alert.append(left, severity);
        container.appendChild(alert);
    });
}

document.getElementById("urlInput").addEventListener("keydown", event => {
    if (event.key === "Enter") scanURL();
});

loadDashboard();
loadAlerts();
