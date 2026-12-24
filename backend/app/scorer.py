import re
from urllib.parse import urlparse

SHORTENERS = {"bit.ly", "tinyurl.com", "t.co", "goo.gl", "cutt.ly",
              "is.gd", "rb.gy", "shorturl.at", "ow.ly"}
RISKY_TLDS = (".xyz", ".top", ".click", ".loan", ".work", ".icu",
              ".buzz", ".cfd", ".sbs", ".live", ".online")
BRANDS = ["sbi", "hdfc", "icici", "axis", "paytm", "phonepe", "amazon",
          "flipkart", "irctc", "uidai", "aadhaar", "trai", "canara"]
OFFICIAL = {"sbi.co.in", "onlinesbi.sbi", "hdfcbank.com", "icicibank.com",
            "axisbank.com", "paytm.com", "phonepe.com", "amazon.in",
            "amazon.com", "flipkart.com", "irctc.co.in", "uidai.gov.in",
            "canarabank.com", "trai.gov.in"}

# group -> (weight, keywords)
KEYWORD_GROUPS = {
    "digital_arrest": (40, [
        "digital arrest", "cbi", "narcotics", "customs", "trai",
        "money laundering", "arrest warrant", "stay on video call",
        "do not disconnect", "don't tell anyone", "do not tell anyone",
        "ಅರೆಸ್ಟ್", "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್", "ಸಿಬಿಐ",
        "डिजिटल अरेस्ट", "सीबीआई", "गिरफ्तार", "मनी लॉन्ड्रिंग",
        "वीडियो कॉल पर रहें", "किसी को न बताएं", "किसी को न बताएँ",
        "gireftari", "kisi ko mat batana"]),
    "kyc_bank": (25, [
        "kyc", "account will be blocked", "account blocked",
        "account suspended", "verify your account", "ಕೆವೈಸಿ",
        "account block aagide", "kyc update maadi", "केवाईसी",
        "खाता बंद", "खाता ब्लॉक", "kyc update karo",
        "aapka account band", "khata band"]),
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
        "last warning", "act now", "ತಕ್ಷಣ", "takshana", "तुरंत", "turant"]),
}

URL_RE = re.compile(
    r"(?:https?://|www\.)\S+|\b(?:[a-z0-9-]+\.)+[a-z]{2,}(?:/\S*)?", re.I)


def check_url(url):
    """Return (points, list of (code, detail)) for one link."""
    full = url if "://" in url else "http://" + url
    try:
        parts = urlparse(full)
        host = (parts.hostname or "").lower().rstrip(".")
    except ValueError:  # badly formed link
        return 0, []
    if not host:
        return 0, []

    official = any(host == o or host.endswith("." + o) for o in OFFICIAL)
    rules = [
        (host in SHORTENERS, 20, "url_shortener"),
        (re.fullmatch(r"\d{1,3}(\.\d{1,3}){3}", host), 30, "url_ip"),
        (host.endswith(RISKY_TLDS), 20, "url_tld"),
        (parts.path.lower().endswith(".apk"), 40, "url_apk"),
        ("xn--" in host, 15, "url_punycode"),
        (host.count("-") >= 2, 10, "url_hyphens"),
        (not official and any(b in host for b in BRANDS), 30, "url_brand"),
    ]
    points = sum(p for hit, p, _ in rules if hit)
    return points, [(code, host) for hit, _, code in rules if hit]


def has_word(text, word):
    """English words match whole words only ('trai' is not in 'train')."""
    if word.isascii():
        pattern = r"(?<![a-z0-9])" + re.escape(word) + r"(?![a-z0-9])"
        return re.search(pattern, text) is not None
    return word in text


def score_message(text):
    t = text.lower().replace("’", "'")
    score, reasons, marks = 0, [], []

    for name, (weight, words) in KEYWORD_GROUPS.items():
        hits = [w for w in words if has_word(t, w)]
        if hits:
            score += min(weight + 10 * (len(hits) - 1), weight * 2)
            reasons.append({"code": name, "detail": ", ".join(hits[:3])})
            marks += [{"text": w, "code": name} for w in hits]

    for url in set(URL_RE.findall(text)):
        clean = url.rstrip(".,);")
        points, found = check_url(clean)
        score += points
        reasons += [{"code": code, "detail": clean} for code, _ in found]
        if found:
            marks.append({"text": clean, "code": found[0][0]})

    score = min(score, 100)
    level = "high" if score >= 60 else "suspicious" if score >= 30 else "low"
    return {"score": score, "level": level, "reasons": reasons, "marks": marks}
