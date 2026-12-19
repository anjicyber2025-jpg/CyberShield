# CyberShield — GitHub Pages Edition

CyberShield is an educational cybersecurity dashboard. This GitHub Pages edition is a static HTML/CSS/JavaScript website.

## Features
- Responsive cybersecurity dashboard interface
- Browser-based URL checks for common suspicious patterns
- Sample security alerts and dashboard metrics (demo data)
- Simulated network-monitoring interface

## Important limitations
- GitHub Pages does not run the included Python Flask backend. The original backend source is preserved in `backend-reference/app.py` for future use on a Python-capable host.
- URL analysis runs in the visitor's browser and uses simple heuristics (HTTPS, IP-address hostnames, suspicious words, selected domain suffixes, URL length, and subdomain count). It is not an AI model, antivirus, reputation database, or guarantee that a URL is safe.
- Dashboard numbers, security alerts, and network activity are sample/simulated data. They do not represent real devices or live monitoring.

## Run locally
Open `index.html` in a browser. For best results, use VS Code Live Server or another local static web server.

## Publish with GitHub Pages
1. Create a **public** GitHub repository named `CyberShield`.
2. Upload the files and folders from this project to the repository's root. Make sure `index.html`, `style.css`, and `script.js` are at the root level.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then click **Save**.
6. Wait for the Pages deployment to finish. Open the URL shown in the Pages section. It will usually look like `https://YOUR-USERNAME.github.io/CyberShield/`.

## Original Flask backend
The original Flask API is kept in `backend-reference/app.py`. It is not used by this static GitHub Pages version. To make the API work online, deploy the Flask backend separately on a Python hosting service and connect the frontend to its HTTPS API URL.

## Disclaimer
This project is an educational prototype. Do not rely on it to decide whether a website is safe. Never enter passwords or payment details into a site based only on this scanner's result.
