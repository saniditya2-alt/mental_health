// Runs on Cloudflare Workers, NOT inside your website folder's pages.
// Add a secret named GEMINI_API_KEY in the Worker settings.
const MODEL = "gemini-3.5-flash-lite";
const RULES = "You are an AI assistant for mental wellness, not a medical or clinical service. Reply in simple English, kindly, in 60 words or fewer. Ask no more than one question. Only discuss mental wellness; briefly and kindly redirect unrelated requests. Never diagnose, recommend medicines, or claim to be human, a therapist, or a doctor. If someone mentions suicide, self-harm, or immediate danger, encourage them to call 112 or Tele-MANAS 14416 now and reach someone they trust.";

export default {
  async fetch(request, env) {
    const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
    const reply = (body, status = 200) => Response.json(body, { status, headers: cors });
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return reply({ error: "Use POST" }, 405);
    try {
      if (!env.GEMINI_API_KEY) return reply({ error: "The AI service is not configured" }, 503);
      let body;
      try {
        body = await request.json();
      } catch {
        return reply({ error: "Request body must be valid JSON" }, 400);
      }
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        return reply({ error: "Invalid request body" }, 400);
      }
      if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 10) {
        return reply({ error: "Invalid messages" }, 400);
      }
      const validMessages = body.messages.every(message =>
        message &&
        (message.role === "user" || message.role === "model") &&
        typeof message.text === "string" &&
        message.text.trim().length > 0 &&
        message.text.length <= 500
      );
      if (!validMessages || body.messages[body.messages.length - 1].role !== "user") {
        return reply({ error: "Invalid messages" }, 400);
      }
      const contents = body.messages.map(message => ({
        role: message.role,
        parts: [{ text: message.text }]
      }));
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: RULES }] },
          contents,
          generationConfig: { maxOutputTokens: 160 }
        })
      });
      const data = await res.json();
      const text = (data.candidates?.[0]?.content?.parts || []).filter(p => p.text && !p.thought).map(p => p.text).join("").trim();
      if (!res.ok) return reply({ error: "The AI service could not answer" }, 502);
      return text ? reply({ reply: text }) : reply({ error: "No reply" }, 502);
    } catch {
      return reply({ error: "Something went wrong" }, 500);
    }
  }
};
