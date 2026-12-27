const axios = require("axios");

async function askAI(question) {
  const system = "You are a friendly WhatsApp assistant. Reply in the same language as the user. If the user writes Roman Urdu, reply in Roman Urdu. Keep answers short and clear.";

  try {
    const res = await axios.post("https://text.pollinations.ai/openai", {
      model: "openai",
      messages: [
        { role: "system", content: system },
        { role: "user", content: question }
      ]
    }, { timeout: 90000 });
    const answer = res.data?.choices?.[0]?.message?.content;
    if (answer) return answer.trim();
    console.log("AI API failed: empty answer");
  } catch (e) {
    console.log("AI API failed:", e.response?.status || e.message);
  }

  try {
    const prompt = system + "\n\nUser: " + question;
    const res = await axios.get(
      "https://text.pollinations.ai/" + encodeURIComponent(prompt),
      { timeout: 90000, responseType: "text" }
    );
    if (typeof res.data === "string" && res.data.trim()) return res.data.trim();
  } catch (e) {
    console.log("AI backup failed:", e.response?.status || e.message);
  }

  return null;
}

module.exports = {
  name: "ai",
  command: ["ai", "gpt", "chatgpt"],
  category: "ai",
  desc: "Chat with AI",
  async execute(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const question = args.join(" ").trim();
    if (!question) {
      return sock.sendMessage(jid, { text: "❌ Sawal likho.\nExample: .ai Pakistan ka capital kya hai?" }, { quoted: msg });
    }
    try {
      await sock.sendMessage(jid, { text: "🤖 Soch raha hun..." }, { quoted: msg });
      const answer = await askAI(question);
      if (!answer) throw new Error("AI not responding");
      await sock.sendMessage(jid, { text: "🤖 " + answer }, { quoted: msg });
    } catch (e) {
      console.log("AI error:", e.message);
      await sock.sendMessage(jid, { text: "❌ AI jawab nahi de saka, thodi dair baad try karo." }, { quoted: msg });
    }
  }
};
