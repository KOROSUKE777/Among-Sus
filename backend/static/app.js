const LANGS = [
  {code: "en", name: "English"},
  {code: "hi", name: "हिन्दी"},
  {code: "kn", name: "ಕನ್ನಡ"}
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
const ICON = {low: "✅", suspicious: "⚠️", high: "🚨"};

const $ = id => document.getElementById(id);
let T = {}, VIDEOS = [], last = null, lastText = "";
let lang = "en";
try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}
if (!LANGS.some(l => l.code === lang)) lang = "en";

// Builds one element. textContent keeps pasted HTML from ever running (XSS-safe).
function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}

// Makes links unclickable when shared, so we never spread a live scam link.
function defang(s) {
  return s.replace(/(https?:\/\/|www\.)\S+/gi,
    u => u.replace(/^http/i, "hxxp").replace(/\./g, "[.]"));
}

async function loadLang(code) {
  try {
    const r = await fetch("/i18n/" + code + ".json");
    T = await r.json();
    lang = code;
    document.documentElement.lang = code;
    try { localStorage.setItem("lang", code); } catch (e) {}
    applyText();
  } catch (e) {
    console.error("Could not load language", code, e);
  }
}

function applyText() {
  document.querySelectorAll("[data-i18n]").forEach(n => {
    const v = T[n.dataset.i18n];
    if (typeof v === "string") n.textContent = v;
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(n => {
    const v = T[n.dataset.i18nPh];
    if (typeof v === "string") n.placeholder = v;
  });
  renderChips(); renderTips(); renderVideos();
  if (last) render(last);
}

function renderChips() {
  const box = $("chips"); box.replaceChildren();
  (T.examples || []).forEach((label, i) => {
    const b = el("button", label, "chip");
    b.onclick = () => { $("msg").value = (EXAMPLES[lang] || EXAMPLES.en)[i]; };
    box.append(b);
  });
}

function renderTips() {
  const box = $("tips"); box.replaceChildren();
  (T.tips || []).forEach(tip => {
    const c = el("div", undefined, "tip");
    c.append(el("h3", tip.t), el("p", tip.d));
    box.append(c);
  });
}

async function loadVideos() {
  try { VIDEOS = await (await fetch("/data/videos.json")).json(); }
  catch (e) { VIDEOS = []; }
  renderVideos();
}

function renderVideos() {
  const box = $("vids"); box.replaceChildren();
  const list = VIDEOS.filter(v => !(v.id || "").startsWith("PASTE"));
  if (!list.length) { box.append(el("p", T.videos_soon || "Videos coming soon.")); return; }
  list.forEach(v => {
    const wrap = el("div", undefined, "video");
    if (v.type === "video" || v.type === "playlist") {
      const base = "https://www.youtube-nocookie.com/embed/";
      const f = document.createElement("iframe");
      f.src = v.type === "playlist"
        ? base + "videoseries?list=" + encodeURIComponent(v.id)
        : base + encodeURIComponent(v.id);
      f.title = v.title; f.loading = "lazy"; f.allowFullscreen = true;
      wrap.append(f, el("p", v.title));
    } else {
      const a = el("a", "▶ " + v.title, "btn ghost linkcard");
      a.href = v.url; a.target = "_blank"; a.rel = "noopener";
      wrap.append(a);
    }
    box.append(wrap);
  });
}

function shareText(d) {
  return [T.share_head, "", "\"" + defang(lastText).slice(0, 700) + "\"", "",
          ICON[d.level] + " " + T.levels[d.level] + " (" + d.score + "/100)",
          T.share_tail, location.origin].join("\n");
}

const sel = $("lang");
LANGS.forEach(l => sel.append(new Option(l.name, l.code)));
sel.value = lang;
sel.onchange = () => loadLang(sel.value);
loadLang(lang).then(loadVideos);