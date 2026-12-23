const log = document.getElementById("log"), input = document.getElementById("msg");
const form = document.getElementById("chat");
const sendButton = form.querySelector("button");
const chips = document.getElementById("chips");
const history = [];          // kept only in memory, cleared when the page closes
let crisisSeen = false;
let sending = false;

const CRISIS = /suicid|kill(ing)? (myself|me)|end(ing)? (my|it) (life|all)|end my life|end it all|take my own life|want(ed)? to die|wanna die|don'?t want to (live|be alive|exist|wake up)|no reason to live|better off without me|(harm|hurt|cut)(ing)? myself|myself.{0,20}(harm|hurt|cut)|self.?harm|can'?t go on|marna chahta|marna chahti|jeena nahi|khudkushi|atmahatya/i;
const CRISIS_REPLY = "I'm really glad you told me. Your safety matters, and you deserve help from a real person right now.\n\nCall 112 (emergency) or 14416 (Tele-MANAS, free, 24x7).\n\nIf you can, go and be with someone you trust, or ask them to come to you. Are you safe at this moment?";
const AFTER_CRISIS = "I'm a computer program and can't give you the help you need right now. Please call 14416 or 112, and tell someone near you how you are feeling.";

const RULES = [
  [/sleep|insomnia|awake/i, "Poor sleep is hard. Try a fixed bedtime, keep your phone away for a while before bed, and breathe out slowly. What keeps you awake?"],
  [/stress|pressure|work|exam|study|money|job|burn/i, "That sounds like a lot of pressure. What is weighing on you the most? Picking one small next step can help."],
  [/anxi|worr|panic|nervous|scared|afraid/i, "Worry can feel very heavy. Try breathing in for 4 counts and out for 6, a few times. What is the worry about?"],
  [/sad|low|depress|cry|hopeless|empty/i, "I'm sorry you're feeling this way. You don't have to carry it alone. Is there someone you trust whom you could talk to today?"],
  [/alone|lonely|nobody|no one/i, "Feeling alone hurts. Could you send a short message to one person today? Helplines on the Find Help page can listen too."],
  [/angry|anger|fight|irritat/i, "It's okay to feel angry. Stepping away and taking a few slow breaths can help before you respond. What happened?"],
  [/help|doctor|counsell|clinic|therap/i, "Open the Find Help page for helplines and clinics near Yelahanka. Tele-MANAS (14416) is free."],
  [/^(hi|hii|hello|hey|namaste)\b/i, "Hello. I'm here to listen. How have you been feeling lately?"]
];

function add(who, text) {
  const d = document.createElement("div");
  d.className = who;
  d.textContent = text;
  log.appendChild(d);
  log.scrollTop = log.scrollHeight;
  return d;
}
function simpleReply(text) {
  const rule = RULES.find(r => r[0].test(text));
  return rule ? rule[1] : "I can only talk about mental wellness. Is there something about your wellbeing you would like to share?";
}
async function send(text) {
  if (crisisSeen) { add("bot", AFTER_CRISIS); return; }
  if (sending) return;
  add("me", text);
  if (CRISIS.test(text.replace(/’/g, "'"))) {
    crisisSeen = true;
    add("bot", CRISIS_REPLY);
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
  const wait = add("bot", "Typing...");
  try {
    const res = await fetch(AI_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history.slice(-10) }) });
    const data = await res.json();
    if (!res.ok || !data.reply) throw new Error();
    wait.textContent = data.reply;
    history.push({ role: "model", text: data.reply });
    if (history.length > 10) history.shift();
  } catch {
    history.pop();
    wait.textContent = simpleReply(text);
  } finally {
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
["I feel stressed", "I can't sleep", "I feel lonely", "Where can I get help?"].forEach(t => {
  const b = document.createElement("button");
  b.textContent = t;
  b.className = "chip";
  b.onclick = () => send(t);
  chips.appendChild(b);
});
document.getElementById("mode").textContent = AI_URL
  ? "AI mode: Gemini writes replies. Messages go to Google and may be stored and reviewed."
  : "Basic mode: pre-written replies are used. Messages stay on this device.";
add("bot", "Hello. How are you feeling today?");
