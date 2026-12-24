# Among Sus

A multilingual (English, Hindi, Kannada) scam- and phishing-awareness tool for India. Paste an SMS, WhatsApp message, or link to get a risk score, reasons, and next steps without storing message text.

**Live demo:** https://among-sus.onrender.com

## Why
Phishing messages, fake "digital arrest" calls, and malicious APKs heavily target elders, students, and first-time smartphone users. Existing tools are often English-first or tied to non-Indian reporting flows.

## Features
- Explainable rule-based scoring with per-signal reasons
- URL & domain checks (shorteners, raw IPs, risky TLDs, look-alike domains, APK links)
- Keyword groups (digital arrest, fake KYC, OTP/card requests, prize bait, app-install pressure, urgency)
- EN / HI / KN UI + safety guidance & official Indian reporting links (`1930`, `cybercrime.gov.in`)
- Privacy-first: messages are not persisted

## How scoring works
Each matched keyword group contributes once (with bonus weight for stronger signals), plus URL heuristics, capped at `0–100` (`<30` low, `30–59` suspicious, `60+` high). See `backend/app/scorer.py`.

## Run locally
```bash
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
