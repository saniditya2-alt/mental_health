const log = document.getElementById("log"), input = document.getElementById("msg");
const form = document.getElementById("chat");
const sendButton = form.querySelector("button");
const chips = document.getElementById("chips");
const history = [];
let crisisSeen = false;
let sending = false;

const CRISIS = /suicid|kill(ing)? (myself|me)|end(ing)? (my|it) (life|all)|take my own life|want(ed)? to die|no reason to live|better off without me|(harm|hurt|cut)(ing)? myself|self.?harm|can'?t go on|marna chahta|marna chahti|jeena nahi|khudkushi|atmahatya|आत्महत्या|खुदकुशी|मरना चाहता|ಮರಣ|ಆತ್ಮಹತ್ಯೆ|ಸಾಯಬೆಕು|தற்கொலை|சாக|ఆత్మహత్య|చనిపోవ/i;

const CHAT_TEXT = {
  en: {
    crisis: "I'm really glad you told me. Your safety matters. Please call 112 (emergency) or 14416 (Tele-MANAS, free, 24x7). If you can, go to someone you trust or ask them to come to you. Are you safe right now?",
    afterCrisis: "Please call 14416 or 112 and tell someone near you how you are feeling.",
    typing: "Typing...",
    greeting: "Hello. How are you feeling today?",
    chips: ["I feel stressed", "I can't sleep", "I feel lonely", "Where can I get help?"],
    aiMode: "AI mode: Gemini writes replies. Messages go to Google and may be reviewed.",
    basicMode: "Basic mode: pre-written replies are used. Messages stay on this device.",
    placeholder: "Type how you are feeling...",
    fallback: "I can only talk about mental wellness. Is there something about your wellbeing you would like to share?"
  },
  hi: {
    crisis: "आपने मुझे बताया, यह अच्छा है। आपकी सुरक्षा सबसे ज़रूरी है। अभी 112 या 14416 (टेली-मनोस, मुफ़्त, 24x7) पर कॉल करें। संभव हो तो किसी भरोसेमंद व्यक्ति के पास जाएँ। क्या आप अभी सुरक्षित हैं?",
    afterCrisis: "कृपया 14416 या 112 पर कॉल करें और अपने पास मौजूद किसी व्यक्ति को बताएं कि आप कैसा महसूस कर रहे हैं।",
    typing: "लिख रहा है...",
    greeting: "नमस्ते। आज आप कैसा महसूस कर रहे हैं?",
    chips: ["मैं तनाव में हूँ", "मैं सो नहीं पाता", "मैं अकेला महसूस करता हूँ", "मुझे मदद कहाँ मिलेगी?"],
    aiMode: "AI मोड: जेमिनी जवाब लिखता है। संदेश Google को भेजे जाते हैं और समीक्षा हो सकती है।",
    basicMode: "साधारण मोड: पहले से लिखे जवाब दिए जाते हैं। संदेश इस डिवाइस पर रहते हैं।",
    placeholder: "अपनी भावना लिखें...",
    fallback: "मैं केवल मानसिक स्वास्थ्य के बारे में बात कर सकता हूँ। क्या आप अपने स्वास्थ्य के बारे में कुछ साझा करना चाहते हैं?"
  },
  kn: {
    crisis: "ನೀವು ಇದನ್ನು ಹೇಳಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಸುರಕ್ಷತೆ ಮುಖ್ಯ. ಈಗ 112 ಅಥವಾ 14416 (Tele-MANAS, ಉಚಿತ, 24x7) ಗೆ ಕರೆ ಮಾಡಿ. ಸಾಧ್ಯವಾದರೆ ವಿಶ್ವಾಸವಿರುವ ಯಾರೊಂದಿಗಾದರೂ ಇರಲಿ. ನೀವು ಈಗ ಸುರಕ್ಷಿತವಾಗಿದ್ದೀರಾ?",
    afterCrisis: "ದಯವಿಟ್ಟು 14416 ಅಥವಾ 112 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ಹತ್ತಿರವಿರುವ ಯಾರಿಗಾದರೂ ನಿಮ್ಮ feeling ಹೇಳಿ.",
    typing: "ಬರೆಯುತ್ತಿದೆ...",
    greeting: "ನಮಸ್ಕಾರ. ನೀವು ಇಂದು ಹೇಗೆ feeling ಮಾಡುತ್ತಿದ್ದೀರಿ?",
    chips: ["ನಾನು ಒತ್ತಡದಲ್ಲಿದ್ದೇನೆ", "ನನಗೆ ನಿದ್ರೆಯಾಗುತ್ತಿಲ್ಲ", "ನಾನು ಒಂಟಿಯಾಗಿದ್ದೇನೆ", "ಸಹಾಯ ಎಲ್ಲಿಂದ ಸಿಗುತ್ತದೆ?"],
    aiMode: "AI ಮೋಡ್: Gemini ಉತ್ತರ ಬರೆಯುತ್ತದೆ. ಸಂದೇಶಗಳನ್ನು Googleಗೆ ಕಳುಹಿಸಲಾಗಬಹುದು.",
    basicMode: "ಸಾಧಾರಣ ಮೋಡ್: ಮೊದಲೇ ಸಿದ್ಧಗೊಳಿಸಿದ ಉತ್ತರಗಳು. ಸಂದೇಶಗಳು ಈ ಸಾಧನದಲ್ಲಿವೆ.",
    placeholder: "ನಿಮ್ಮ feeling ಅನ್ನು ಇಲ್ಲಿ ಬರೆಯಿರಿ...",
    fallback: "ನಾನು ಮಾನಸಿಕ ಆರೋಗ್ಯದ ಬಗ್ಗೆ ಮಾತ್ರ ಮಾತನಾಡಬಲ್ಲೆ. ನಿಮ್ಮ wellbeing ಬಗ್ಗೆ ಏನಾದರೂ ಹಂಚಿಕೊಳ್ಳಲು ಬಯಸುತ್ತೀರಾ?"
  },
  ta: {
    crisis: "நீங்கள் இதைச் சொன்னதற்கு நன்றி. உங்கள் பாதுகாப்பே முக்கியம். உடனே 112 அல்லது 14416 (Tele-MANAS, இலவசம், 24x7) அணையுங்கள். யாரோ ஒரு நம்பகமானவருடன் இருக்குங்கள். நீங்கள் இப்போது பாதுகாப்பாக உள்ளீர்களா?",
    afterCrisis: "14416 அல்லது 112 அணைத்து, அருகில் இருக்கும் ஒருவரிடம் உங்கள் நிலையை சொல்லுங்கள்.",
    typing: "எழுதுகிறது...",
    greeting: "வணக்கம். இன்று நீங்கள் எப்படி இருக்கிறீர்கள்?",
    chips: ["எனக்கு மனஅழுத்தம்", "எனக்கு தூக்கம் வரவில்லை", "நான் தனிமையாக இருக்கிறேன்", "உதவி எங்கே கிடைக்கும்?"],
    aiMode: "AI பயன்முறை: Gemini பதில்களை எழுதும். செய்திகள் Googleக்கு அனுப்பப்படலாம்.",
    basicMode: "அடிப்படை பயன்முறை: முன்பே தயாரித்த பதில்கள். செய்திகள் இந்த சாதனத்திலேயே இருக்கும்.",
    placeholder: "நீங்கள் எப்படி உணர்கிறீர்கள் என்று எழுதுங்கள்...",
    fallback: "நான் மனநலம் பற்றி மட்டுமே பேச முடியும். உங்கள் நல்வாழ்வைப் பற்றி ஏதாவது பகிர விரும்புகிறீர்களா?"
  },
  te: {
    crisis: "మీరు చెప్పినందుకు ధన్యవాదాలు. మీ భద్రత ముఖ్యం. వెంటనే 112 లేదా 14416 (Tele-MANAS, ఉచితం, 24x7)కు కాల్ చేయండి. వీలైతే నమ్మకమైన వ్యక్తి దగ్గర ఉండండి. మీరు ఇప్పుడు సురక్షితంగా ఉన్నారా?",
    afterCrisis: "దయచేసి 14416 లేదా 112కు కాల్ చేసి, దగ్గర ఉన్న వ్యక్తికి మీ భావన చెప్పండి.",
    typing: "వ్రాస్తోంది...",
    greeting: "నమస్కారం. ఈ రోజు మీరు ఎలా feel చేస్తున్నారు?",
    chips: ["నాకు ఒత్తిడిగా ఉంది", "నిద్రపట్టడం లేదు", "నాకు ఒంటరిగా ఉంది", "సహాయం ఎక్కడ లభిస్తుంది?"],
    aiMode: "AI మోడ్: Gemini సమాధానాలు వ్రాస్తుంది. సందేశాలు Googleకి పంపబడవచ్చు.",
    basicMode: "బేసిక్ మోడ్: ముందే వ్రాసిన సమాధానాలు. సందేశాలు ఈ పరికరంలోనే ఉంటాయి.",
    placeholder: "మీరు ఎలా అనిపిస్తున్నారో వ్రాయండి...",
    fallback: "నేను మానసిక ఆరోగ్యం గురించి మాత్రమే మాట్లాడగలను. మీ ఆరోగ్యం గురించి ఏదైనా చెప్పాలనుకుంటున్నారా?"
  }
};

const LANG_RULES = {
  en: [
    [/^hi\b|^hello\b|^hey\b|^namaste\b/i, "Hello. I'm here to listen. How have you been feeling lately?"],
    [/sleep|insomnia|awake/i, "Poor sleep is hard. Try a fixed bedtime, keep your phone away before bed, and breathe out slowly. What keeps you awake?"],
    [/headache|head pain|migraine/i, "Headaches can make everything feel harder. Rest in a quiet, dim place, drink water, and avoid screens for a while. If it is severe, sudden, or keeps happening, consider speaking to a doctor. What else are you experiencing?"],
    [/tired|fatigue|exhausted|drained/i, "Feeling tired can affect your mood and concentration. Try a short rest, regular meals, and water. If it lasts, a health professional can help. What has been making you tired?"],
    [/stress|pressure|work|exam|study|money|job|burn/i, "That sounds like a lot of pressure. What is weighing on you the most? Picking one small next step can help."],
    [/anxi|worr|panic|nervous|scared|afraid/i, "Worry can feel heavy. Try breathing in for 4 counts and out for 6. What is the worry about?"],
    [/sad|low|depress|cry|hopeless|empty/i, "I'm sorry you're feeling this way. Could you talk to someone you trust today?"],
    [/alone|lonely|nobody|no one/i, "Feeling alone hurts. Could you send a short message to one person today?"],
    [/angry|anger|fight|irritat/i, "It's okay to feel angry. Take a few slow breaths before responding. What happened?"],
    [/help|doctor|counsell|clinic|therap/i, "Open the Find Help page for helplines and clinics. Tele-MANAS (14416) is free."]
  ],
  hi: [
    [/नींद|सोना|स्लीप/i, "नींद की परेशानी कठिन होती है। सोने से पहले फोन दूर रखें और धीरे-धीरे साँस छोड़ें। क्या बात नींद रोक रही है?"],
    [/तनाव|परीक्षा|पैसा|काम/i, "यह बहुत दबाव लग रहा है। इनमें से कौन सी बात सबसे भारी है? एक छोटा अगला कदम चुनें।"],
    [/डर|घबर|चिंता|पैनिक/i, "चिंता भारी लग सकती है। 4 तक अंदर और 6 तक बाहर साँस लें। चिंता किस बात से है?"],
    [/उदास|दुख|अकेल/i, "मुझे अफ़सोस है कि आप ऐसा महसूस कर रहे हैं। क्या आज किसी भरोसेमंद व्यक्ति से बात कर सकते हैं?"]
  ]
};

function add(who, text) {
  const d = document.createElement("div");
  d.className = who;
  d.textContent = text;
  log.appendChild(d);
  log.scrollTop = log.scrollHeight;
  return d;
}
function simpleReply(text) {
  const language = window.I18N?.language || "en";
  const rules = LANG_RULES[language] || LANG_RULES.en;
  const rule = rules.find(r => r[0].test(text));
  return rule ? rule[1] : (CHAT_TEXT[language] || CHAT_TEXT.en).fallback;
}
function chatText() {
  return CHAT_TEXT[window.I18N?.language || "en"] || CHAT_TEXT.en;
}
function updateMode() {
  document.getElementById("mode").textContent = AI_URL ? chatText().aiMode : chatText().basicMode;
  input.placeholder = chatText().placeholder;
  input.setAttribute("aria-label", chatText().placeholder);
  sendButton.textContent = chatText().chips.length ? (window.I18N?.t("send") || "Send") : "Send";
}
function renderChips() {
  chips.replaceChildren();
  chatText().chips.forEach(text => {
    const b = document.createElement("button");
    b.textContent = text;
    b.className = "chip";
    b.onclick = () => send(text);
    chips.appendChild(b);
  });
}
async function send(text) {
  if (crisisSeen) { add("bot", chatText().afterCrisis); return; }
  if (sending) return;
  add("me", text);
  if (/headache|head pain|migraine/i.test(text)) {
    add("bot", "Headaches can make everything feel harder. Rest in a quiet, dim place, drink water, and avoid screens for a while. If it is severe, sudden, or keeps happening, consider speaking to a doctor. What else are you experiencing?");
    return;
  }
  if (CRISIS.test(text.replace(/’/g, "'"))) {
    crisisSeen = true;
    add("bot", chatText().crisis);
    input.disabled = true;
    sendButton.disabled = true;
    chips.querySelectorAll("button").forEach(button => { button.disabled = true; });
    return;
  }
  if (!AI_URL) { add("bot", simpleReply(text)); return; }

  sending = true;
  input.disabled = true;
  sendButton.disabled = true;
  chips.querySelectorAll("button").forEach(button => { button.disabled = true; });
  history.push({ role: "user", text });
  if (history.length > 10) history.shift();
  const wait = add("bot", chatText().typing);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch(AI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: history.slice(-10),
        language: window.I18N?.language || "en"
      }),
      signal: controller.signal
    });
    const data = await res.json();
    if (!res.ok || !data.reply) throw new Error();
    wait.textContent = data.reply;
    history.push({ role: "model", text: data.reply });
    if (history.length > 10) history.shift();
  } catch {
    history.pop();
    wait.textContent = simpleReply(text);
  } finally {
    clearTimeout(timeout);
    sending = false;
    if (!crisisSeen) {
      input.disabled = false;
      sendButton.disabled = false;
      chips.querySelectorAll("button").forEach(button => { button.disabled = false; });
      input.focus();
    }
  }
  log.scrollTop = log.scrollHeight;
}
form.addEventListener("submit", e => {
  e.preventDefault();
  const text = input.value.trim();
  if (text) send(text);
  input.value = "";
});
renderChips();
updateMode();
add("bot", chatText().greeting);
window.addEventListener("languagechange", () => {
  renderChips();
  updateMode();
});
