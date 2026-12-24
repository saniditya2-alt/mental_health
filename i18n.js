(() => {
  const LANGUAGES = {
    en: "English",
    hi: "हिन्दी",
    kn: "ಕನ್ನಡ",
    ta: "தமிழ்",
    te: "తెలుగు"
  };

  const messages = {
    en: {
      home: "Home", check: "Self-Check", help: "Find Help", learn: "Learn", chat: "AI Chat",
      pause: "Pause", play: "Play",
      helpline: "Need help now? Call Tele-MANAS: 14416 (free, 24x7)",
      language: "Language", chat_title: "Talk it through", send: "Send",
      gentle_start: "A gentle place to start",
      hero_title: "Mental wellness, one step at a time.",
      hero_intro: "Find a moment to check in with yourself, explore practical guidance, or connect with support.",
      take_check: "Take the self-check",
      find_support: "Find support",
      free_note: "Free and anonymous. No login needed.",
      reminder: "A reminder",
      small_steps: "Small steps count.",
      reminder_text: "You don't have to figure everything out today. Start wherever you are.",
      explore: "Explore at your own pace",
      how_help: "How can we help?",
      check_card: "Check in with yourself",
      check_card_text: "Use a short self-check to reflect on how you've been feeling.",
      support_card: "Find support",
      support_card_text: "Explore helplines and support services you can reach out to.",
      learn_card: "Learn something helpful",
      learn_card_text: "Read approachable guides about stress and everyday wellbeing.",
      chat_card: "Talk it through",
      chat_card_text: "Chat with a simple assistant when you want a place to start.",
      chat_notice: "This is a computer program, not a person or therapist. For adults 18+ only. When AI mode is active, your messages are sent to Google and may be stored and reviewed. This website does not save chats. Please do not share personal details."
    },
    hi: {
      home: "होम", check: "स्व-जांच", help: "मदद पाएँ", learn: "जानें", chat: "एआई चैट",
      pause: "रोकें", play: "चलाएँ",
      helpline: "अभी मदद चाहिए? टेली-मनोस: 14416 पर कॉल करें (मुफ़्त, 24x7)",
      language: "भाषा", chat_title: "अपनी बात कहें", send: "भेजें",
      gentle_start: "शुरुआत करने के लिए एक शांत जगह",
      hero_title: "मानसिक स्वास्थ्य, एक कदम एक समय।",
      hero_intro: "अपने बारे में थोड़ा सोचें, व्यावहारिक मार्गदर्शन देखें या सहायता से जुड़ें।",
      take_check: "स्व-जांच लें",
      find_support: "सहायता पाएँ",
      free_note: "मुफ़्त और गुमनाम। लॉगिन जरूरी नहीं।",
      reminder: "एक याद दिलाना",
      small_steps: "छोटे कदम मायने रखते हैं।",
      reminder_text: "आज सब कुछ तय करने की जरूरत नहीं। जहाँ हैं वहीं से शुरू करें।",
      explore: "अपनी गति से देखें",
      how_help: "हम आपकी कैसे मदद कर सकते हैं?",
      check_card: "अपने बारे में सोचें",
      check_card_text: "छोटी स्व-जांच से अपने हाल के अनुभव पर विचार करें।",
      support_card: "सहायता पाएँ",
      support_card_text: "हेल्पलाइन और सहायता सेवाओं के बारे में देखें।",
      learn_card: "कुछ उपयोगी जानें",
      learn_card_text: "तनाव और दैनिक स्वास्थ्य पर सरल मार्गदर्शन पढ़ें।",
      chat_card: "अपनी बात कहें",
      chat_card_text: "शुरुआत के लिए सरल सहायक से चैट करें।",
      chat_notice: "यह एक कंप्यूटर प्रोग्राम है, व्यक्ति या चिकित्सक नहीं। यह केवल 18 वर्ष से अधिक आयु वालों के लिए है। AI मोड में संदेश Google को भेजे जाते हैं और समीक्षा के लिए रखे जा सकते हैं। यह वेबसाइट चैट नहीं सहेजती। कृपया निजी जानकारी साझा न करें।"
    },
    kn: {
      home: "ಮುಖಪುಟ", check: "ಸ್ವಯಂ-ಪರಿಶೀಲನೆ", help: "ಸಹಾಯ ಹುಡುಕಿ", learn: "ಕಲಿ", chat: "AI ಚಾಟ್",
      pause: "ನಿಲ್ಲಿಸಿ", play: "ಪ್ರಾರಂಭಿಸಿ",
      helpline: "ಈಗ ಸಹಾಯ ಬೇಕೇ? Tele-MANAS: 14416 ಗೆ ಕರೆ ಮಾಡಿ (ಉಚಿತ, 24x7)",
      language: "ಭಾಷೆ", chat_title: "ನಿಮ್ಮ ಮಾತು ಹೇಳಿ", send: "ಕಳುಹಿಸಿ",
      gentle_start: "ಆರಂಭಿಸಲು ಶಾಂತ ಸ್ಥಳ",
      hero_title: "ಮಾನಸಿಕ ಯೋಗಕ್ಷೇಮ, ಒಂದು ಒಂದು ಹೆಜ್ಜೆ.",
      hero_intro: "ನಿಮ್ಮ ಬಗ್ಗೆ düşünಿಸಿ, ಸರಳ मार्गದರ್ಶನ ತಿಳಿದುಕೊಳ್ಳಿ ಅಥವಾ ಸಹಾಯ ಪಡೆದು ಕೋಳ್ಳಿ.",
      take_check: "ಸ್ವಯಂ-ಪರಿಶೀಲನೆ ಮಾಡಿ",
      find_support: "ಸಹಾಯ ಹುಡುಕಿ",
      free_note: "ಉಚಿತ ಮತ್ತು ಅನಾಮಧೇಯ. ಲಾಗಿನ್ ಬೇಕಿಲ್ಲ.",
      reminder: "ಒಂದು herinnerೆ",
      small_steps: "ಚಿಕ್ಕ ಹೆಜ್ಜೆಗಳು ಮುಖ್ಯ.",
      reminder_text: "ಇವತ್ತು ಎಲ್ಲವನ್ನೂ ನಿರ್ಧರಿಸಲು ಅಗತ್ಯವಿಲ್ಲ. ಇದ್ದ ಸ್ಥಳದಿಂದಲೇ ಆರಂಭಿಸಿ.",
      explore: "ನಿಮ್ಮ ವೇಗದಲ್ಲಿ Explore ಮಾಡಿ",
      how_help: "ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
      check_card: "ನಿಮ್ಮ ಬಗ್ಗೆ ಪರಿಶೀಲಿಸಿ",
      check_card_text: "ನಿಮ್ಮ feeling ಗಳ ಬಗ್ಗೆ विचारಿಸಲು ಸಂक्षಿಪ್ತ ಸ್ವಯಂ-ಪರಿಶೀಲನೆ.",
      support_card: "ಸಹಾಯ ಹುಡುಕಿ",
      support_card_text: "Helpline ಮತ್ತು support ಸೇವೆಗಳು ಹುಡುಕಿ.",
      learn_card: "ಉಪಯುಕ್ತ ವಿಷಯ ತಿಳಿಯಿರಿ",
      learn_card_text: "ಒತ್ತಡ ಮತ್ತು ದೈನಂದಿನ welzijn ಕುರಿತು ಸರಳ मार्गದರ್ಶನ ಓದಿ.",
      chat_card: "ಮಾತನಾಡಿ",
      chat_card_text: "ಆರಂಭಿಸಲು ನಮ್ಮ ಸರಳ ಸಹಾಯಕನೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ.",
      chat_notice: "ಇದು ಕಂಪ್ಯೂಟರ್ ಪ್ರೋಗ್ರಾಂ ಆಗಿದೆ, ವ್ಯಕ್ತಿ ಅಥವಾ ಚಿಕಿತ್ಸೆಗಾರ ಅಲ್ಲ. ಇದು 18+ ವ್ಯಕ್ತಿಗಳಿಗೆ ಮಾತ್ರ. AI ಮೋಡ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಸಂದೇಶಗಳನ್ನು Google‌ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಅವುಗಳನ್ನು ಪರಿಶೀಲಿಸಬಹುದು. ಈ ವೆಬ್‌ಸೈಟ್ ಚಾಟ್‌ಗಳನ್ನು ಉಳಿಸುವುದಿಲ್ಲ. ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
    },
    ta: {
      home: "முகப்பு", check: "சுய-சோதனை", help: "உதவி தேடு", learn: "அறிக", chat: "AI அரட்டை",
      pause: "நிறுத்து", play: "இயக்கு",
      helpline: "இப்போது உதவி தேவையா? Tele-MANAS: 14416 அணையுங்கள் (இலவசம், 24x7)",
      language: "மொழி", chat_title: "உங்கள் மனதை பகிருங்கள்", send: "அனுப்பு",
      gentle_start: "தொடங்க ஒரு அமைதியான இடம்",
      hero_title: "மனநலம், ஒரு நேரத்தில் ஒரு படி.",
      hero_intro: "உங்களைப் பற்றி சிந்திக்கவும், வழிகாட்டுதல் பெறவும் அல்லது உதவி தேடவும்.",
      take_check: "சுய-சோதனை செய்க",
      find_support: "உதவி தேடு",
      free_note: "இலவசம், பெயர் தேவையில்லை. உள்நுழைவு தேவையில்லை.",
      reminder: "ஒரு நினைவூட்டல்",
      small_steps: "சிறிய படிகள் முக்கியம்.",
      reminder_text: "இன்று எல்லாவற்றையும் தீர்மானிக்க வேண்டாம். நீங்கள் இருக்குமிடத்திலிருந்தே தொடங்குங்கள்.",
      explore: "உங்கள் வேகத்தில் பாருங்கள்",
      how_help: "எப்படி உதவலாம்?",
      check_card: "உங்களைச் சோதிக்கவும்",
      check_card_text: "சிறிய சுய-சோதனையுடன் உங்கள் நிலையைப் புரிந்துகொள்ளுங்கள்.",
      support_card: "உதவி தேடு",
      support_card_text: "தொலைபேசி உதவி மற்றும் ஆதரவு சேவைகளை பார்க்கவும்.",
      learn_card: "உதவிகரமானவை அறிக",
      learn_card_text: "மனஅழுத்தம் மற்றும் அன்றாட நல்வாழ்வு பற்றிய வழிகாட்டல்.",
      chat_card: "உங்கள் மனதை பகிருங்கள்",
      chat_card_text: "தொடங்குவதற்கு எளிய உதவியாளர் அரட்டையில் பேசுங்கள்.",
      chat_notice: "இது கணினி நிரல்; மனிதர் அல்லது மருத்துவர் அல்ல. இது 18+ வயதினருக்கானது. AI பயன்முறையில் உங்கள் செய்திகள் Googleக்கு அனுப்பப்படும்; அவை மதிப்பாய்வு செய்யப்படலாம். இந்த வலைதளம் அரட்டைகளைச் சேமிக்காது. தனிப்பட்ட தகவல்களைப் பகிர வேண்டாம்."
    },
    te: {
      home: "హోమ్", check: "స్వీయ-పరీక్ష", help: "సహాయం కనుగొను", learn: "నేర్చుకోండి", chat: "AI చాట్",
      pause: "నిలిపి", play: "చాలించు",
      helpline: "ఇప్పుడు సహాయం కావాలా? Tele-MANAS: 14416కి కాల్ చేయండి (ఉచితం, 24x7)",
      language: "భాష", chat_title: "మీ మనసులోని మాట చెప్పండి", send: "పంపండి",
      gentle_start: "ప్రారంభించడానికి ప్రశాంతమైన చోటు",
      hero_title: "మానసిక ఆరోగ్యం, ఒక్కో అడుగుగా.",
      hero_intro: "మీ భావనలను పరిశీలించుకోండి, మార్గదర్శకం పొందండి లేదా సహాయం కనుగొనండి.",
      take_check: "స్వీయ-పరీక్ష చేయండి",
      find_support: "సహాయం కనుగొనండి",
      free_note: "ఉచితం మరియు గోప్యం. లాగిన్ అవసరం లేదు.",
      reminder: "ఒక గుర్తు",
      small_steps: "చిన్న అడుగులు ముఖ్యం.",
      reminder_text: "ఈరోజే ప్రతిదీ పరిష్కరించాల్సిన అవసరం లేదు. మీరు ఉన్న చోటు నుంచే ప్రారంభించండి.",
      explore: "మీ వేగంలో చూడండి",
      how_help: "మేమెలా సహాయం చేస్తాం?",
      check_card: "మీరే పరిశీలించుకోండి",
      check_card_text: "మీ గత అనుభూతులను reflect చేసేందుకు చిన్న స్వీయ-పరీక్ష.",
      support_card: "సహాయం కనుగొనండి",
      support_card_text: "హెల్ప్‌లైన్లు మరియు సహాయ సేవలను చూడండి.",
      learn_card: "ఉపయోగకరమైనది తెలుసుకోండి",
      learn_card_text: "ఒత్తిడి మరియు రోజువారీ ఆరోగ్యం గురించి సులభ మార్గదర్శకం.",
      chat_card: "మీ మనసు చెప్పండి",
      chat_card_text: "ప్రారంభించడానికి సరళమైన సహాయకంతో చాట్ చేయండి.",
      chat_notice: "ఇది కంప్యూటర్ ప్రోగ్రాం, వ్యక్తి లేదా వైద్యుడు కాదు. ఇది 18+ వారికి మాత్రమే. AI మోడ్‌లో మీ సందేశాలు Googleకి పంపబడతాయి మరియు పరిశీలించబడవచ్చు. ఈ వెబ్‌సైట్ చాట్లను సేవ్ చేయదు. వ్యక్తిగత వివరాలను పంచుకోవద్దు."
    }
  };

  const saved = localStorage.getItem("mental-wellness-language");
  let language = Object.hasOwn(messages, saved) ? saved : "en";

  function t(key) {
    return messages[language][key] || messages.en[key] || key;
  }

  function translatePage() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach(element => {
      element.textContent = t(element.dataset.i18n);
    });

    document.querySelectorAll("nav a").forEach(link => {
      const file = (link.getAttribute("href") || "").toLowerCase();
      if (file === "index.html") link.textContent = t("home");
      if (file === "questionnaire.html") link.textContent = t("check");
      if (file === "directory.html") link.textContent = t("help");
      if (file === "resources.html") link.textContent = t("learn");
      if (file === "chat.html") link.textContent = t("chat");
    });

    document.querySelectorAll(".pause-label").forEach(element => { element.textContent = t("pause"); });
    document.querySelectorAll(".resume-label").forEach(element => { element.textContent = t("play"); });
    document.querySelectorAll(".helpline-track span").forEach(element => { element.textContent = t("helpline"); });
  }

  function addSelector() {
    const nav = document.querySelector("nav");
    if (!nav) return;
    const existing = document.getElementById("language-selector");
    if (existing) existing.remove();

    const label = document.createElement("label");
    label.id = "language-selector";
    label.className = "language-selector";
    const text = document.createElement("span");
    text.className = "sr-only";
    text.dataset.i18n = "language";
    text.textContent = t("language");
    const select = document.createElement("select");
    select.setAttribute("aria-label", t("language"));
    Object.entries(LANGUAGES).forEach(([code, name]) => {
      const option = document.createElement("option");
      option.value = code;
      option.textContent = name;
      option.selected = code === language;
      select.appendChild(option);
    });
    select.addEventListener("change", () => {
      language = select.value;
      localStorage.setItem("mental-wellness-language", language);
      translatePage();
      window.dispatchEvent(new CustomEvent("languagechange", { detail: { language } }));
    });
    label.append(text, select);
    nav.appendChild(label);
  }

  window.I18N = {
    get language() { return language; },
    get name() { return LANGUAGES[language]; },
    t,
    languages: LANGUAGES
  };

  translatePage();
  addSelector();
})();
