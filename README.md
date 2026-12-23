# Among-Sus
A website to combat the increasing Digital/Cyber scam.

![tests](https://github.com/KOROSUKE777/Among-Sus/actions/workflows/ci.yml/badge.svg)

A multilingual (English, Hindi, Kannada) scam-awareness tool for India. Paste a suspicious
SMS, WhatsApp message or link and get a risk score, the reasons it was flagged, and safe next
steps. Built as a community project at ISE, Sambhram Institute of Technology.

**Live demo: https://among-sus.onrender.com/ ** 

## Why
Phishing messages, fake "digital arrest" calls and malicious APKs target elders, shopkeepers
and students in our area. Existing checkers are English-first and point to US/EU reporting.
Among Sus uses Indian scam patterns, Hindi/Kannada/Kanglish wording, and India's reporting
channels (1930, cybercrime.gov.in).

## Features
- Explainable rule-based scoring: every point shown with its reason
- URL checks: shorteners, raw IPs, risky TLDs, look-alike brand domains, APK links
- Keyword groups: digital arrest, fake KYC, OTP requests, prize bait, app-install bait, urgency
- UI in English, Hindi and Kannada
- Safety guidelines and official government awareness resources
- No message text is stored

## How scoring works
Each keyword group adds its weight once, with extra points for more matches. Each suspicious
URL trait adds points. The total is capped at 100: under 30 low, 30-59 suspicious, 60+ high.
See `backend/app/scorer.py`.

## Run locally
```bash
cd backend
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
Open http://127.0.0.1:8000. Tests: `python -m pytest -q`.

Docker: `cd backend && docker build -t among-sus . && docker run -p 8000:8000 among-sus`


## Limitations
Rule-based and keyword-driven. It misses new wording and can flag genuine messages.
Hindi and Kannada keyword lists are small. It is an awareness aid, not a guarantee.

## Team
- <SHREYAS>: <built and deployed the website>
- <SUMIT>: <Presentation>
- <ROHIT>: <Documentation>

## License
MIT

[def]: https://among-sus.onrender.com/