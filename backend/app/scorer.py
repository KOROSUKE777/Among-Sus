import re
from urllib.parse import urlparse

# Link shorteners hide where you're really going
SHORTENERS = {"bit.ly", "tinyurl.com", "t.co", "goo.gl", "cutt.ly",
              "is.gd", "rb.gy", "shorturl.at", "ow.ly"}

# Domain endings scammers love because they're cheap
RISKY_TLDS = (".xyz", ".top", ".click", ".loan", ".work", ".icu",
              ".buzz", ".cfd", ".sbs", ".live", ".online")

# Brand names scammers imitate
BRANDS = ["sbi", "hdfc", "icici", "axis", "paytm", "phonepe", "amazon",
          "flipkart", "irctc", "uidai", "aadhaar", "trai", "canara"]

# The REAL websites of those brands
OFFICIAL = {"sbi.co.in", "onlinesbi.sbi", "hdfcbank.com", "icicibank.com",
            "axisbank.com", "paytm.com", "phonepe.com", "amazon.in",
            "amazon.com", "flipkart.com", "irctc.co.in", "uidai.gov.in",
            "canarabank.com", "trai.gov.in"}


def check_url(url):
    """Look at one link. Return (points, list of (code, detail))."""
    full = url if "://" in url else "http://" + url
    host = (urlparse(full).hostname or "").lower().rstrip(".")
    if not host:
        return 0, []

    points = 0
    found = []

    if host in SHORTENERS:
        points += 20
        found.append(("url_shortener", host))
    if re.fullmatch(r"\d{1,3}(\.\d{1,3}){3}", host):
        points += 30
        found.append(("url_ip", host))
    if host.endswith(RISKY_TLDS):
        points += 20
        found.append(("url_tld", host))
    if urlparse(full).path.lower().endswith(".apk"):
        points += 40
        found.append(("url_apk", host))
    if "xn--" in host:
        points += 15
        found.append(("url_punycode", host))
    if host.count("-") >= 2:
        points += 10
        found.append(("url_hyphens", host))
    for brand in BRANDS:
        is_official = any(host == o or host.endswith("." + o) for o in OFFICIAL)
        if brand in host and not is_official:
            points += 30
            found.append(("url_brand", host))
            break
    return points, found

KEYWORD_GROUPS = {
    "digital_arrest": (40, [
        "digital arrest", "cbi", "narcotics", "customs", "trai",
        "money laundering", "arrest warrant", "stay on video call",
        "do not disconnect", "don't tell anyone", "do not tell anyone",
        # Kannada
        "ಅರೆಸ್ಟ್", "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್", "ಸಿಬಿಐ",
        # Hindi + Hinglish
        "डिजिटल अरेस्ट", "सीबीआई", "गिरफ्तार", "मनी लॉन्ड्रिंग",
        "वीडियो कॉल पर रहें", "किसी को न बताएं", "किसी को न बताएँ",
        "gireftari", "kisi ko mat batana"]),
    "kyc_bank": (25, [
        "kyc", "account will be blocked", "account blocked",
        "account suspended", "verify your account",
        "ಕೆವೈಸಿ", "account block aagide", "kyc update maadi",
        "केवाईसी", "खाता बंद", "खाता ब्लॉक",
        "kyc update karo", "aapka account band", "khata band"]),
    "otp_sharing": (25, [
        "share otp", "send otp", "cvv", "pin number", "ಒಟಿಪಿ", "otp kodi",
        "ओटीपी बताएं", "ओटीपी शेयर", "otp batao", "otp bhejo"]),
    "prize_lottery": (25, [
        "you have won", "lottery", "lucky draw", "claim your prize",
        "ಬಹುಮಾನ", "लॉटरी", "इनाम जीता", "inaam jeeta"]),
    "app_install": (30, [
        "install this app", "download the app", "apk", "anydesk",
        "teamviewer", "quicksupport", "ऐप डाउनलोड"]),
    "urgency": (15, [
        "immediately", "within 24 hours", "within 2 hours", "urgent",
        "last warning", "act now", "ತಕ್ಷಣ", "takshana",
        "तुरंत", "turant"]),
}

LABELS = {
    "digital_arrest": "Fake police/CBI/digital-arrest wording",
    "kyc_bank": "Fake KYC / bank-block wording",
    "otp_sharing": "Asks for OTP or card details",
    "prize_lottery": "Prize / lottery bait",
    "app_install": "App-install or remote-access bait",
    "urgency": "Pressure / urgency words",
}

URL_RE = re.compile(
    r"(?:https?://|www\.)\S+|\b(?:[a-z0-9-]+\.)+[a-z]{2,}(?:/\S*)?", re.I)

ADVICE = {
    "high": ("Do NOT click, reply or share anything. Block the sender. "
             "Call 1930 or report at cybercrime.gov.in. Real police or CBI "
             "never ask for money or hold 'digital arrests'.",
             "ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ, ಉತ್ತರಿಸಬೇಡಿ, ಯಾವುದೇ ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. "
             "1930 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ."),
    "suspicious": ("Be careful. Don't click links. Verify by calling the "
                   "official number on your card or the company's own site. "
                   "If unsure, call 1930.",
                   "ಜಾಗರೂಕರಾಗಿರಿ. ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ. ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ "
                   "ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ. ಅನುಮಾನವಿದ್ದರೆ 1930 ಗೆ ಕರೆ ಮಾಡಿ."),
    "low": ("No known scam pattern found, but this tool can miss new tricks. "
            "Never share OTP, PIN or card details.",
            "ಯಾವುದೇ ಅನುಮಾನಾಸ್ಪದ ಮಾದರಿ ಕಂಡುಬಂದಿಲ್ಲ, ಆದರೂ OTP, PIN ಅಥವಾ "
            "ಕಾರ್ಡ್ ವಿವರಗಳನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ."),
}


def has_word(text, word):
    """English words must match whole words ('trai' must not match 'train')."""
    if word.isascii():
        pattern = r"(?<![a-z0-9])" + re.escape(word) + r"(?![a-z0-9])"
        return re.search(pattern, text) is not None
    return word in text  # Kannada script: plain substring match


def score_message(text):
    t = text.lower().replace("’", "'")
    score = 0
    reasons = []

    for name, (weight, words) in KEYWORD_GROUPS.items():
        hits = [w for w in words if has_word(t, w)]
        if hits:
            score += min(weight + 10 * (len(hits) - 1), weight * 2)
            reasons.append({"code": name, "detail": ", ".join(hits[:3])})

    for url in set(URL_RE.findall(text)):
        points, found = check_url(url.rstrip(".,);"))
        score += points
        for code, _ in found:
            reasons.append({"code": code, "detail": url})

    score = min(score, 100)
    level = "high" if score >= 60 else "suspicious" if score >= 30 else "low"
    return {"score": score, "level": level, "reasons": reasons}