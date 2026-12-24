const LANGS = [
  {code: "en", name: "English"},
  {code: "hi", name: "हिन्दी"},
  {code: "kn", name: "ಕನ್ನಡ"}
];

const VIDEOS = [
  {type: "video", id: "3RMWM4oNQ8A", title: "Scam & phishing awareness video 1"},
  {type: "video", id: "FUHERaMk0z8", title: "Scam & phishing awareness video 2"},
  {type: "channel", url: "https://www.youtube.com/@cyberdosti4c",
   title: "Cyber Dost (I4C, Ministry of Home Affairs): official YouTube channel"},
  {type: "link", url: "https://i4c.mha.gov.in/awareness.aspx",
   title: "I4C awareness material: posters, videos and handbooks"}
];

// [digital arrest, KYC, normal] for each language
const EXAMPLES = {
  en: ["This is CBI. Your Aadhaar is linked to money laundering. Stay on video call and don't tell anyone.",
       "Your SBI account will be blocked. Update KYC now: http://sbi-kyc-update.xyz/login",
       "Hi, are you coming to class tomorrow? Bring the notes."],
  hi: ["CBI अधिकारी बोल रहा हूँ। आपका नाम मनी लॉन्ड्रिंग में आया है। वीडियो कॉल पर रहें और किसी को न बताएं।",
       "आपका खाता बंद हो जाएगा। तुरंत केवाईसी अपडेट करें: http://sbi-kyc-update.xyz/login",
       "क्या आप कल कक्षा में आ रहे हैं? नोट्स लेकर आना।"],
  kn: ["ಇದು CBI. ನಿಮ್ಮ ಮೇಲೆ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ವಾರಂಟ್ ಇದೆ. ವೀಡಿಯೊ ಕಾಲ್‌ನಲ್ಲಿ ಇರಿ, ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.",
       "Nimma account block aagide. KYC update maadi takshana: http://sbi-kyc-update.xyz/login",
       "ನಾಳೆ ಕ್ಲಾಸ್‌ಗೆ ಬರ್ತೀಯಾ? ನೋಟ್ಸ್ ತರಬೇಕು."]
};

const TEXT = {
  en: {
    nav_check: "ScamCheck", nav_safe: "Stay Safe", nav_videos: "Videos", nav_about: "About",
    hero_title: "Don't get scammed. Check first.",
    hero_sub: "Among Sus helps you spot phishing messages, fake “digital arrest” calls and dangerous apps.",
    hero_cta: "Check a message",
    check_title: "ScamCheck",
    check_sub: "Paste an SMS, WhatsApp message or link you received.",
    ph: "Paste the message here…",
    paste: "Paste", clear: "Clear", go: "Check", going: "Checking…",
    ex_label: "Try an example:",
    examples: ["Digital arrest", "KYC message", "Normal message"],
    privacy: "🔒 Your message is not saved.",
    limits: "This is an awareness aid, not a guarantee. It can miss new tricks.",
    empty: "Please paste a message first.",
    err: "Could not reach the server. Please try again.",
    levels: {low: "Low risk", suspicious: "Suspicious", high: "High risk"},
    why: "Why it was flagged", none: "No known scam pattern found.", todo: "What to do",
    advice: {
      high: "Do not click, reply or share anything. Block the sender and tell someone at home. Real police or CBI never hold a 'digital arrest' on video call and never ask for money.",
      suspicious: "Be careful. Don't click links. Verify by calling the number printed on your card or on the company's own website.",
      low: "No known scam pattern found, but this tool can miss new tricks. Never share OTP, PIN or card details."
    },
    reasons: {
      digital_arrest: "Fake police / CBI / digital-arrest wording",
      kyc_bank: "Fake KYC / account-block wording",
      otp_sharing: "Asks for OTP or card details",
      prize_lottery: "Prize / lottery bait",
      app_install: "App-install or remote-access bait",
      urgency: "Pressure / urgency words",
      url_shortener: "Shortened link hides the real destination",
      url_ip: "Link uses a raw IP address",
      url_tld: "Unusual domain ending often used in scams",
      url_apk: "Link downloads an APK file",
      url_punycode: "Look-alike characters in the domain",
      url_hyphens: "Many hyphens in the domain, common in fake sites",
      url_brand: "Domain imitates a known name but is not the official site"
    },
    share: "Share on WhatsApp",
    call: "Call 1930 (cyber helpline)",
    report: "Report on cybercrime.gov.in",
    share_head: "🔍 I checked this message on Among Sus:",
    share_tail: "Don't click links or share OTP. Check messages here:",
    safe_title: "Stay Safe",
    tips: [
      {t: "Police never arrest on video call", d: "Real police, CBI, customs or courts never ask you to stay on a video call, never 'digitally arrest' anyone and never ask for money to close a case. Hang up."},
      {t: "Never share OTP, PIN or CVV", d: "Not with the bank, not with 'customer care', not with anyone. Banks never ask for them."},
      {t: "Don't install apps from links", d: "Install apps only from Google Play or the App Store. An APK sent on WhatsApp or SMS can take over your phone."},
      {t: "Stop and think", d: "Scammers create panic ('within 2 hours', 'account blocked'). Pause, breathe and talk to someone at home."},
      {t: "Read the link carefully", d: "sbi-kyc-update.xyz is not SBI. When in doubt, type the bank's real website yourself."},
      {t: "Already scammed? Act fast", d: "Call 1930 or report at cybercrime.gov.in as early as possible, and tell your bank."}
    ],
    videos_title: "Learn with videos",
    about_title: "About Among Sus",
    about_text: "Among Sus is a community awareness project that helps people spot phishing, digital arrest scams and fake apps. It is an awareness aid, not a guarantee."
  },

  hi: {
    nav_check: "स्कैमचेक", nav_safe: "सुरक्षित रहें", nav_videos: "वीडियो", nav_about: "हमारे बारे में",
    hero_title: "ठगी से बचें। पहले जाँच करें।",
    hero_sub: "Among Sus आपको फ़िशिंग संदेश, नकली “डिजिटल अरेस्ट” कॉल और खतरनाक ऐप्स पहचानने में मदद करता है।",
    hero_cta: "संदेश जाँचें",
    check_title: "स्कैमचेक",
    check_sub: "आपको मिला SMS, WhatsApp संदेश या लिंक यहाँ पेस्ट करें।",
    ph: "संदेश यहाँ पेस्ट करें…",
    paste: "पेस्ट", clear: "साफ़ करें", go: "जाँचें", going: "जाँच हो रही है…",
    ex_label: "उदाहरण आज़माएँ:",
    examples: ["डिजिटल अरेस्ट", "KYC संदेश", "सामान्य संदेश"],
    privacy: "🔒 आपका संदेश सेव नहीं किया जाता।",
    limits: "यह केवल जागरूकता का साधन है, गारंटी नहीं। यह नई तरह की ठगी पहचानने में चूक सकता है।",
    empty: "पहले कोई संदेश पेस्ट करें।",
    err: "सर्वर से संपर्क नहीं हो सका। दोबारा कोशिश करें।",
    levels: {low: "कम जोखिम", suspicious: "संदिग्ध", high: "ज़्यादा जोखिम"},
    why: "संदेह के कारण", none: "कोई जानी-पहचानी ठगी का पैटर्न नहीं मिला।", todo: "क्या करें",
    advice: {
      high: "लिंक पर क्लिक न करें, जवाब न दें और कोई जानकारी साझा न करें। भेजने वाले को ब्लॉक करें और घर के किसी व्यक्ति को बताएँ। असली पुलिस या CBI कभी वीडियो कॉल पर 'डिजिटल अरेस्ट' नहीं करती और पैसे नहीं माँगती।",
      suspicious: "सावधान रहें। लिंक पर क्लिक न करें। अपने कार्ड पर छपे नंबर या कंपनी की अपनी वेबसाइट के नंबर पर फ़ोन करके पुष्टि करें।",
      low: "कोई जानी-पहचानी ठगी का पैटर्न नहीं मिला, फिर भी यह टूल नई चालें चूक सकता है। OTP, PIN या कार्ड की जानकारी किसी को न बताएँ।"
    },
    reasons: {
      digital_arrest: "नकली पुलिस / CBI / डिजिटल अरेस्ट जैसी भाषा",
      kyc_bank: "नकली KYC / खाता बंद होने की धमकी",
      otp_sharing: "OTP या कार्ड की जानकारी माँगी गई",
      prize_lottery: "इनाम / लॉटरी का लालच",
      app_install: "ऐप इंस्टॉल / रिमोट एक्सेस का लालच",
      urgency: "जल्दबाज़ी / दबाव वाले शब्द",
      url_shortener: "छोटा किया गया लिंक असली पता छुपाता है",
      url_ip: "लिंक में सीधा IP पता है",
      url_tld: "ऐसा डोमेन अंत जो ठग अक्सर इस्तेमाल करते हैं",
      url_apk: "लिंक APK फ़ाइल डाउनलोड करवाता है",
      url_punycode: "डोमेन में मिलते-जुलते नकली अक्षर हैं",
      url_hyphens: "डोमेन में कई हाइफ़न हैं, नकली साइटों में आम",
      url_brand: "डोमेन किसी जाने-माने नाम की नकल करता है पर असली साइट नहीं है"
    },
    share: "WhatsApp पर साझा करें",
    call: "1930 पर कॉल करें (साइबर हेल्पलाइन)",
    report: "cybercrime.gov.in पर शिकायत करें",
    share_head: "🔍 मैंने यह संदेश Among Sus पर जाँचा:",
    share_tail: "लिंक पर क्लिक न करें, OTP साझा न करें। संदेश यहाँ जाँचें:",
    safe_title: "सुरक्षित रहने के नियम",
    tips: [
      {t: "पुलिस वीडियो कॉल पर गिरफ़्तार नहीं करती", d: "असली पुलिस, CBI, कस्टम्स या कोर्ट कभी वीडियो कॉल पर रुकने को नहीं कहते, किसी को 'डिजिटल अरेस्ट' नहीं करते और केस बंद करने के लिए पैसे नहीं माँगते। कॉल काट दें।"},
      {t: "OTP, PIN और CVV किसी को न बताएँ", d: "बैंक या 'कस्टमर केयर' को भी नहीं। बैंक कभी ये नहीं माँगते।"},
      {t: "लिंक से ऐप इंस्टॉल न करें", d: "ऐप सिर्फ़ Google Play या App Store से लें। WhatsApp या SMS पर आई APK फ़ाइल आपका फ़ोन कंट्रोल कर सकती है।"},
      {t: "रुकिए, सोचिए", d: "ठग घबराहट पैदा करते हैं ('2 घंटे में', 'खाता बंद')। रुकें, गहरी साँस लें और घर के किसी से बात करें।"},
      {t: "लिंक ध्यान से देखें", d: "sbi-kyc-update.xyz SBI नहीं है। शक हो तो बैंक की असली वेबसाइट खुद टाइप करें।"},
      {t: "ठगी हो गई? तुरंत कदम उठाएँ", d: "जल्द से जल्द 1930 पर कॉल करें या cybercrime.gov.in पर शिकायत करें और अपने बैंक को बताएँ।"}
    ],
    videos_title: "वीडियो से सीखें",
    about_title: "Among Sus के बारे में",
    about_text: "Among Sus एक सामुदायिक जागरूकता परियोजना है, जो लोगों को फ़िशिंग, डिजिटल अरेस्ट ठगी और नकली ऐप्स पहचानने में मदद करती है। यह जागरूकता का साधन है, गारंटी नहीं।"
  },

  kn: {
    nav_check: "ಸ್ಕ್ಯಾಮ್‌ಚೆಕ್", nav_safe: "ಸುರಕ್ಷಿತವಾಗಿರಿ", nav_videos: "ವೀಡಿಯೊಗಳು", nav_about: "ಬಗ್ಗೆ",
    hero_title: "ವಂಚನೆಗೆ ಒಳಗಾಗಬೇಡಿ. ಮೊದಲು ಪರಿಶೀಲಿಸಿ.",
    hero_sub: "Among Sus ನಿಮಗೆ ಫಿಶಿಂಗ್ ಸಂದೇಶಗಳು, ನಕಲಿ “ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್” ಕರೆಗಳು ಮತ್ತು ಅಪಾಯಕಾರಿ ಆ್ಯಪ್‌ಗಳನ್ನು ಗುರುತಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
    hero_cta: "ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ",
    check_title: "ಸ್ಕ್ಯಾಮ್‌ಚೆಕ್",
    check_sub: "ನಿಮಗೆ ಬಂದ SMS, WhatsApp ಸಂದೇಶ ಅಥವಾ ಲಿಂಕ್ ಇಲ್ಲಿ ಅಂಟಿಸಿ.",
    ph: "ಸಂದೇಶವನ್ನು ಇಲ್ಲಿ ಅಂಟಿಸಿ…",
    paste: "ಅಂಟಿಸಿ", clear: "ಅಳಿಸಿ", go: "ಪರಿಶೀಲಿಸಿ", going: "ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…",
    ex_label: "ಉದಾಹರಣೆ ಪ್ರಯತ್ನಿಸಿ:",
    examples: ["ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್", "KYC ಸಂದೇಶ", "ಸಾಮಾನ್ಯ ಸಂದೇಶ"],
    privacy: "🔒 ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಉಳಿಸಲಾಗುವುದಿಲ್ಲ.",
    limits: "ಇದು ಅರಿವು ಮೂಡಿಸುವ ಸಾಧನ ಮಾತ್ರ, ಖಾತರಿಯಲ್ಲ. ಹೊಸ ರೀತಿಯ ವಂಚನೆಗಳನ್ನು ಇದು ಗುರುತಿಸದಿರಬಹುದು.",
    empty: "ಮೊದಲು ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ.",
    err: "ಸರ್ವರ್ ತಲುಪಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    levels: {low: "ಕಡಿಮೆ ಅಪಾಯ", suspicious: "ಅನುಮಾನಾಸ್ಪದ", high: "ಹೆಚ್ಚಿನ ಅಪಾಯ"},
    why: "ಅನುಮಾನಕ್ಕೆ ಕಾರಣಗಳು", none: "ಯಾವುದೇ ಅನುಮಾನಾಸ್ಪದ ಮಾದರಿ ಕಂಡುಬಂದಿಲ್ಲ.", todo: "ಏನು ಮಾಡಬೇಕು",
    advice: {
      high: "ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ, ಉತ್ತರಿಸಬೇಡಿ, ಯಾವುದೇ ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಕಳುಹಿಸಿದವರನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು ಮನೆಯವರಿಗೆ ತಿಳಿಸಿ. ನಿಜವಾದ ಪೊಲೀಸರು ಅಥವಾ CBI ವೀಡಿಯೊ ಕಾಲ್‌ನಲ್ಲಿ 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಮಾಡುವುದಿಲ್ಲ, ಹಣವನ್ನೂ ಕೇಳುವುದಿಲ್ಲ.",
      suspicious: "ಜಾಗರೂಕರಾಗಿರಿ. ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ. ನಿಮ್ಮ ಕಾರ್ಡ್‌ನಲ್ಲಿರುವ ಅಥವಾ ಕಂಪನಿಯ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿರುವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
      low: "ಯಾವುದೇ ಅನುಮಾನಾಸ್ಪದ ಮಾದರಿ ಕಂಡುಬಂದಿಲ್ಲ, ಆದರೂ ಈ ಸಾಧನ ಹೊಸ ರೀತಿಯ ಮೋಸಗಳನ್ನು ತಪ್ಪಿಸಿಕೊಳ್ಳಬಹುದು. OTP, PIN ಅಥವಾ ಕಾರ್ಡ್ ವಿವರಗಳನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ."
    },
    reasons: {
      digital_arrest: "ನಕಲಿ ಪೊಲೀಸ್ / CBI / ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಭಾಷೆ",
      kyc_bank: "ನಕಲಿ KYC / ಖಾತೆ ಬ್ಲಾಕ್ ಬೆದರಿಕೆ",
      otp_sharing: "OTP ಅಥವಾ ಕಾರ್ಡ್ ವಿವರ ಕೇಳಲಾಗಿದೆ",
      prize_lottery: "ಬಹುಮಾನ / ಲಾಟರಿ ಆಮಿಷ",
      app_install: "ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ / ರಿಮೋಟ್ ಆಕ್ಸೆಸ್ ಆಮಿಷ",
      urgency: "ಆತುರ / ಒತ್ತಡದ ಪದಗಳು",
      url_shortener: "ಚಿಕ್ಕದಾಗಿಸಿದ ಲಿಂಕ್ ನಿಜವಾದ ವಿಳಾಸವನ್ನು ಮರೆಮಾಡುತ್ತದೆ",
      url_ip: "ಲಿಂಕ್‌ನಲ್ಲಿ ನೇರ IP ವಿಳಾಸ ಇದೆ",
      url_tld: "ವಂಚಕರು ಹೆಚ್ಚಾಗಿ ಬಳಸುವ ಡೊಮೇನ್ ಅಂತ್ಯ",
      url_apk: "ಲಿಂಕ್ APK ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿಸುತ್ತದೆ",
      url_punycode: "ಡೊಮೇನ್‌ನಲ್ಲಿ ಹೋಲುವ ನಕಲಿ ಅಕ್ಷರಗಳಿವೆ",
      url_hyphens: "ಡೊಮೇನ್‌ನಲ್ಲಿ ಹಲವು ಹೈಫನ್‌ಗಳಿವೆ, ನಕಲಿ ಸೈಟ್‌ಗಳಲ್ಲಿ ಸಾಮಾನ್ಯ",
      url_brand: "ಡೊಮೇನ್ ಪ್ರಸಿದ್ಧ ಹೆಸರನ್ನು ಅನುಕರಿಸುತ್ತದೆ, ಆದರೆ ಅಧಿಕೃತ ಸೈಟ್ ಅಲ್ಲ"
    },
    share: "WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ",
    call: "1930 ಗೆ ಕರೆ ಮಾಡಿ (ಸೈಬರ್ ಸಹಾಯವಾಣಿ)",
    report: "cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ",
    share_head: "🔍 ನಾನು ಈ ಸಂದೇಶವನ್ನು Among Sus ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿದೆ:",
    share_tail: "ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ, OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಸಂದೇಶಗಳನ್ನು ಇಲ್ಲಿ ಪರಿಶೀಲಿಸಿ:",
    safe_title: "ಸುರಕ್ಷತಾ ನಿಯಮಗಳು",
    tips: [
      {t: "ಪೊಲೀಸರು ವೀಡಿಯೊ ಕಾಲ್‌ನಲ್ಲಿ ಬಂಧಿಸುವುದಿಲ್ಲ", d: "ನಿಜವಾದ ಪೊಲೀಸ್, CBI, ಕಸ್ಟಮ್ಸ್ ಅಥವಾ ನ್ಯಾಯಾಲಯ ವೀಡಿಯೊ ಕಾಲ್‌ನಲ್ಲಿ ಇರಲು ಹೇಳುವುದಿಲ್ಲ, ಯಾರನ್ನೂ 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್' ಮಾಡುವುದಿಲ್ಲ, ಪ್ರಕರಣ ಮುಗಿಸಲು ಹಣವನ್ನೂ ಕೇಳುವುದಿಲ್ಲ. ಕರೆ ಕಟ್ ಮಾಡಿ."},
      {t: "OTP, PIN, CVV ಯಾರಿಗೂ ಹೇಳಬೇಡಿ", d: "ಬ್ಯಾಂಕ್ ಅಥವಾ 'ಕಸ್ಟಮರ್ ಕೇರ್'ಗೂ ಹೇಳಬೇಡಿ. ಬ್ಯಾಂಕ್‌ಗಳು ಇವುಗಳನ್ನು ಎಂದಿಗೂ ಕೇಳುವುದಿಲ್ಲ."},
      {t: "ಲಿಂಕ್ ಮೂಲಕ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ", d: "ಆ್ಯಪ್‌ಗಳನ್ನು Google Play ಅಥವಾ App Store ನಿಂದ ಮಾತ್ರ ಪಡೆಯಿರಿ. WhatsApp ಅಥವಾ SMS ನಲ್ಲಿ ಬಂದ APK ಫೈಲ್ ನಿಮ್ಮ ಫೋನ್ ಅನ್ನು ನಿಯಂತ್ರಿಸಬಹುದು."},
      {t: "ನಿಲ್ಲಿ, ಯೋಚಿಸಿ", d: "ವಂಚಕರು ಗಾಬರಿ ಹುಟ್ಟಿಸುತ್ತಾರೆ ('2 ಗಂಟೆಯೊಳಗೆ', 'ಖಾತೆ ಬ್ಲಾಕ್'). ನಿಲ್ಲಿ, ಉಸಿರು ತೆಗೆದುಕೊಳ್ಳಿ, ಮನೆಯವರೊಂದಿಗೆ ಮಾತನಾಡಿ."},
      {t: "ಲಿಂಕ್ ಗಮನವಿಟ್ಟು ನೋಡಿ", d: "sbi-kyc-update.xyz SBI ಅಲ್ಲ. ಅನುಮಾನವಿದ್ದರೆ ಬ್ಯಾಂಕ್‌ನ ನಿಜವಾದ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ನೀವೇ ಟೈಪ್ ಮಾಡಿ."},
      {t: "ವಂಚನೆಯಾಯಿತೇ? ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ", d: "ಆದಷ್ಟು ಬೇಗ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ ಮತ್ತು ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ."}
    ],
    videos_title: "ವೀಡಿಯೊಗಳ ಮೂಲಕ ಕಲಿಯಿರಿ",
    about_title: "Among Sus ಬಗ್ಗೆ",
    about_text: "Among Sus ಒಂದು ಸಮುದಾಯ ಜಾಗೃತಿ ಯೋಜನೆ. ಫಿಶಿಂಗ್, ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ವಂಚನೆ ಮತ್ತು ನಕಲಿ ಆ್ಯಪ್‌ಗಳನ್ನು ಗುರುತಿಸಲು ಜನರಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಇದು ಅರಿವಿನ ಸಾಧನ, ಖಾತರಿಯಲ್ಲ."
  }
};
