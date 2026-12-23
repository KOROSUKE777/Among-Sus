from app.scorer import score_message, check_url


def codes(result):
    return {r["code"] for r in result["reasons"]}


def test_digital_arrest_is_high():
    r = score_message("This is CBI. Your Aadhaar is linked to money laundering. "
                      "Stay on video call and don't tell anyone.")
    assert r["level"] == "high"
    assert "digital_arrest" in codes(r)


def test_fake_kyc_link_is_high():
    r = score_message("Your SBI account will be blocked. Update KYC now: "
                      "http://sbi-kyc-update.xyz/login")
    assert r["level"] == "high"
    assert "url_brand" in codes(r)


def test_normal_message_is_low():
    r = score_message("Hi, are you coming to class tomorrow? Bring the notes.")
    assert r["level"] == "low"


def test_train_is_not_trai():
    assert score_message("Your train ticket is confirmed. Have a safe journey.")["score"] == 0


def test_shortener_flagged():
    points, found = check_url("https://bit.ly/abc")
    assert points == 20 and found[0][0] == "url_shortener"


def test_apk_link_flagged():
    assert check_url("http://example.com/offer.apk")[0] >= 40


def test_official_domain_not_flagged():
    assert check_url("https://www.sbi.co.in/web")[0] == 0


def test_hindi_kyc():
    r = score_message("आपका खाता बंद हो जाएगा। तुरंत केवाईसी अपडेट करें")
    assert r["level"] in ("suspicious", "high")


def test_kanglish_kyc():
    r = score_message("Nimma account block aagide, kyc update maadi takshana")
    assert r["score"] >= 30