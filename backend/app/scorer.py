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