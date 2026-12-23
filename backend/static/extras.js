// Add-on for index.html: Sus-meter, screenshot reading, voice input.
// It reuses $, lang, last, render and applyText from the main script.
const L = {
  en: {shot:"Read a screenshot", mic:"Speak", stop:"Stop listening",
       reading:"Reading the screenshot…", fix:"Correct any mistakes in the text, then press Check.",
       noText:"No text found. Try a clearer screenshot.", listening:"Listening… your browser's speech service processes the audio.",
       micFail:"Voice did not work. Allow the microphone and try Google Chrome."},
  hi: {shot:"स्क्रीनशॉट पढ़ें", mic:"बोलें", stop:"सुनना बंद करें",
       reading:"स्क्रीनशॉट पढ़ा जा रहा है…", fix:"गलतियाँ सुधारें, फिर जाँचें दबाएँ।",
       noText:"कोई लिखावट नहीं मिली। साफ़ स्क्रीनशॉट आज़माएँ।", listening:"सुन रहे हैं… आवाज़ आपके ब्राउज़र की स्पीच सेवा समझती है।",
       micFail:"आवाज़ काम नहीं कर पाई। माइक की अनुमति दें और Google Chrome आज़माएँ।"},
  kn: {shot:"ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಓದಿ", mic:"ಮಾತನಾಡಿ", stop:"ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ",
       reading:"ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಓದಲಾಗುತ್ತಿದೆ…", fix:"ತಪ್ಪುಗಳನ್ನು ಸರಿಪಡಿಸಿ, ನಂತರ ಪರಿಶೀಲಿಸಿ ಒತ್ತಿ.",
       noText:"ಯಾವುದೇ ಅಕ್ಷರ ಸಿಗಲಿಲ್ಲ. ಸ್ಪಷ್ಟವಾದ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಪ್ರಯತ್ನಿಸಿ.", listening:"ಕೇಳುತ್ತಿದ್ದೇವೆ… ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ ಸ್ಪೀಚ್ ಸೇವೆ ಧ್ವನಿಯನ್ನು ಸಂಸ್ಕರಿಸುತ್ತದೆ.",
       micFail:"ಧ್ವನಿ ಕೆಲಸ ಮಾಡಲಿಲ್ಲ. ಮೈಕ್‌ಗೆ ಅನುಮತಿ ನೀಡಿ, Google Chrome ಪ್ರಯತ್ನಿಸಿ."}
};

// ---------- Sus-meter ----------
function gauge(score) {
  const box = document.createElement("div");
  box.innerHTML = `<svg class="gauge" viewBox="0 0 200 112" aria-hidden="true">
    <path d="M20 100A80 80 0 0 1 52.98 35.28" stroke="var(--low)"/>
    <path d="M52.98 35.28A80 80 0 0 1 124.72 23.92" stroke="var(--suspicious)"/>
    <path d="M124.72 23.92A80 80 0 0 1 180 100" stroke="var(--high)"/>
    <line class="needle" x1="100" y1="100" x2="100" y2="36"/>
    <circle cx="100" cy="100" r="7" fill="var(--ink)"/></svg>`;  // fixed markup, no user text
  const svg = box.firstElementChild;
  setTimeout(() => { svg.querySelector(".needle").style.transform = `rotate(${-90 + 1.8 * score}deg)`; }, 60);
  return svg;
}
$("home").prepend(gauge(85));

const baseRender = render;
render = function (d) {
  baseRender(d);
  const card = $("out").querySelector(".card");
  card.prepend(gauge(d.score));
  card.querySelectorAll(".actions .btn").forEach(b => b.textContent = b.textContent.replace(/^\S+\s/, ""));
};

// ---------- Buttons ----------
function make(tag, cls) {
  const e = document.createElement(tag);
  e.className = cls;
  return e;
}
const row = make("div", "extra");
const shotBtn = make("button", "ghost");
const micBtn = make("button", "ghost");
const status = make("p", "note");
const file = make("input", "");
file.type = "file"; file.accept = "image/*"; file.hidden = true;
status.setAttribute("aria-live", "polite");
row.append(shotBtn, micBtn);
document.querySelector("#check .row").after(row, status, file);

let rec = null;
function label() {
  shotBtn.textContent = L[lang].shot;
  micBtn.textContent = rec ? L[lang].stop : L[lang].mic;
}
const baseApply = applyText;
applyText = function () { baseApply(); status.textContent = ""; label(); };

function clearResult() { $("out").replaceChildren(); last = null; }

// ---------- Screenshot (the image stays on the device) ----------
function loadOCR() {
  if (window.Tesseract) return Promise.resolve();
  return new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js";
    s.onload = ok;
    s.onerror = () => { s.remove(); fail(new Error("could not download the text reader")); };
    document.head.append(s);
  });
}
shotBtn.onclick = () => file.click();
file.onchange = async () => {
  const image = file.files[0];
  if (!image) return;
  shotBtn.disabled = true;
  status.textContent = L[lang].reading;
  try {
    await loadOCR();
    const worker = await Tesseract.createWorker("eng+hin+kan");
    const { data } = await worker.recognize(image);
    await worker.terminate();
    const text = data.text.trim();
    if (text) { $("msg").value = text; clearResult(); }
    status.textContent = text ? L[lang].fix : L[lang].noText;
  } catch (e) {
    status.textContent = "Error: " + (e.message || e);
  }
  shotBtn.disabled = false;
  file.value = "";
};

// ---------- Voice ----------
const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!Speech) micBtn.hidden = true;
micBtn.onclick = () => {
  if (rec) { rec.stop(); return; }
  const before = $("msg").value.trim();
  let failed = false;
  rec = new Speech();
  rec.lang = {en: "en-IN", hi: "hi-IN", kn: "kn-IN"}[lang];
  rec.interimResults = true;
  rec.onresult = e => {
    const said = Array.from(e.results, r => r[0].transcript).join(" ");
    $("msg").value = (before + " " + said).trim();
    clearResult();
  };
  rec.onerror = e => { failed = true; status.textContent = L[lang].micFail + " (" + e.error + ")"; };
  rec.onend = () => { rec = null; if (!failed) status.textContent = L[lang].fix; label(); };
  rec.start();
  status.textContent = L[lang].listening;
  label();
};
$("clear").addEventListener("click", () => { if (rec) rec.abort(); status.textContent = ""; });

label();
if (last) render(last);