import re
from urllib.parse import urlparse

#Link shortners are used by scammers inorder to fool people into clicking on malicious links. 
SHORTNERS = {"bit.ly","tinyurl.com","adf.ly","goo.gl","ow.ly","is.gd","buff.ly","t.co","tiny.cc","lc.chat","soo.gd","shorte.st","cutt.ly","is.gd","rb.gy","v.gd","tr.im","cli.gs","po.st","bc.vc","u.to","ity.im","q.gs","twurl.nl","snipurl.com","short.to"}

# Domain endings are loveeedd by scammers as they can be used to create malicious domains that look similar to legitimate ones.
RISKY_TLDS = (".xyz",".top",".club",".online",".site",".website",".space",".tech",".store",".fun",".info",".biz",".work",".pro",".pw",".io",".me",".click",".loan",".work",".buzz",".buzz",".cfd",".sbs",".live",".online",".link",".win",".vip",".party",".stream",".download",".host",".today",".world",".solutions",".support",".services",".company",".digital",".network",".systems",".media"  )

#Brand names are often used by scammers to create malicious domains that look similar to legitimate ones.
BRANDS  = ["paypal","amazon","apple","google","microsoft","facebook","instagram","twitter","linkedin","netflix","spotify","uber","airbnb","dropbox","slack","zoom","salesforce","adobe","intel","nvidia","amd","tesla","nike","coca-cola","pepsi","mcdonalds","starbucks","walmart","target","sbi","hdfc","icici","axis","kotak","yesbank","paytm","phonepe","googlepay","amazonpay","bhim","upi","amazon.in","flipkart","myntra","ajio","snapdeal","shopclues","payu","razorpay","instamojo","cashfree","citruspay","paytm.com","amazon.in","flipkart.com","myntra.com","ajio.com","snapdeal.com","shopclues.com","canara","hdfc","icici","axis","kotak","yesbank","paytm","phonepe","googlepay","amazonpay","bhim","upi","irtctc","uidai","aadhaar","pan","passport","driving license","voter id","ration card","trai","gst","income tax","pf","epf","pension","insurance","lic","sbi","hdfc","icici","axis","kotak","yesbank","paytm","phonepe","googlepay","amazonpay","bhim","upi"]

#The Real Websites of those brands are used to compare with the domains in the links to check if they are malicious or not.
OFFICIAL = {"sbi.co.in","hdfcbank.com","icicibank.com","axisbank.com","kotak.com","yesbank.in","paytm.com","phonepe.com","googlepay.com","amazonpay.in","bhimupi.org.in","amazon.in","flipkart.com","myntra.com","ajio.com","snapdeal.com","shopclues.com","onlinesbi.sbi","amazon.com","trai.gov.in","uidai.gov.in","pan.utiitsl.com","passportindia.gov.in","parivahan.gov.in","voterportal.eci.gov.in","epfindia.gov.in","licindia.in","irctc.co.in","gst.gov.in","incometaxindiaefiling.gov.in","pfms.nic.in","epfindia.gov.in","licindia.in","sbi.co.in","hdfcbank.com","icicibank.com","axisbank.com","kotak.com","yesbank.in","paytm.com","phonepe.com","googlepay.com","amazonpay.in","bhimupi.org.in","amazon.in","flipkart.com","myntra.com","ajio.com","snapdeal.com","shopclues.com","onlinesbi.sbi","amazon.com","trai.gov.in","uidai.gov.in","pan.utiitsl.com","passportindia.gov.in","parivahan.gov.in","voterportal.eci.gov.in","epfindia.gov.in","licindia.in","irctc.co.in","gst.gov.in","incometaxindiaefiling.gov.in","pfms.nic.in"}

def check_url(url):
    """Look at one link.Return (points ,list_of_reasons)."""
    # urpalse needs "http://" in front to understand the url properly. If it is not there, we add it.
    full = url if "://" in url else "http://" + url
    host = (urlparse(full).hostname or " ").lower().rstrip(".")
    if not host:
        return 0, []

    points = 0
    reasons = []

    if host in SHORTNERS:
        points += 20
        reasons.append("Shortened link hides the real destination")

    # 4 groups of 1-3 digits separated by dots, like 192.168.1.5
    if re.fullmatch(r"\d{1,3}(\.\d{1,3}){3}", host):
        points += 30
        reasons.append("Link uses a raw IP address")

    if host.endswith(RISKY_TLDS):
        points += 20
        reasons.append("Unusual domain ending often used in scams")

    if urlparse(full).path.lower().endswith(".apk"):
        points += 40
        reasons.append("Link downloads an APK file")

    if "xn--" in host:
        points += 15
        reasons.append("Look-alike characters in the domain")

    if host.count("-") >= 2:
        points += 10
        reasons.append("Many hyphens in domain, common in fake sites")

    # Fake brand: the name appears in the domain but it's not the real site
    for brand in BRANDS:
        is_official = any(host == o or host.endswith("." + o) for o in OFFICIAL)
        if brand in host and not is_official:
            points += 30
            reasons.append(f"Domain imitates '{brand}' but is not the official site")
            break  # one brand warning is enough

    return points, reasons

KEYWORD_GROUPS = {
    "digital_arrest": (40, [
        "digital arrest", "cbi", "narcotics", "customs", "trai",
        "money laundering", "arrest warrant", "stay on video call",
        "do not disconnect", "don't tell anyone", "do not tell anyone",
        "ಅರೆಸ್ಟ್"]),
    "kyc_bank": (25, [
        "kyc", "account will be blocked", "account blocked",
        "account suspended", "verify your account", "ಕೆವೈಸಿ",
        "account block aagide", "kyc update maadi"]),
    "otp_sharing": (25, [
        "share otp", "send otp", "cvv", "pin number", "ಒಟಿಪಿ", "otp kodi"]),
    "prize_lottery": (25, [
        "you have won", "lottery", "lucky draw", "claim your prize", "ಬಹುಮಾನ"]),
    "app_install": (30, [
        "install this app", "download the app", "apk", "anydesk",
        "teamviewer", "quicksupport"]),
    "urgency": (15, [
        "immediately", "within 24 hours", "within 2 hours", "urgent",
        "last warning", "act now", "ತಕ್ಷಣ", "takshana"]),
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
            # first hit = full weight, each extra hit +10, max double weight
            points = min(weight + 10 * (len(hits) - 1), weight * 2)
            score += points
            reasons.append(f"{LABELS[name]}: {', '.join(hits[:3])}")

    for url in set(URL_RE.findall(text)):
        points, url_reasons = check_url(url.rstrip(".,);"))
        score += points
        reasons += [f"{r} [{url}]" for r in url_reasons]

    score = min(score, 100)
    level = "high" if score >= 60 else "suspicious" if score >= 30 else "low"
    return {"score": score, "level": level, "reasons": reasons,
            "advice": ADVICE[level][0], "advice_kn": ADVICE[level][1]}