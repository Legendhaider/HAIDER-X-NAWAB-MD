module.exports = {
    name: "translate",
    command: ["translate", "trt", "tr"],
    category: "tools",
    desc: "Translate text to any language",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        const ctx = msg.message?.extendedTextMessage?.contextInfo;
        const quotedText = ctx?.quotedMessage?.conversation || ctx?.quotedMessage?.extendedTextMessage?.text || "";
        let lang = "en";
        let text = "";
        if (args && args.length && args[0].length <= 3) {
            lang = args[0].toLowerCase();
            text = args.slice(1).join(" ") || quotedText;
        } else {
            text = (args || []).join(" ") || quotedText;
        }
        if (!text) {
            return sock.sendMessage(jid, { text: "❌ Enter text to translate\nExample: .trt en tum kaise ho\nExample: .trt ur how are you" }, { quoted: msg });
        }
        try {
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${lang}&dt=t&q=${encodeURIComponent(text)}`;
            const res = await fetch(url);
            const data = await res.json();
            const result = data[0].map(x => x[0]).join("");
            await sock.sendMessage(jid, { text: `🌐 *TRANSLATE*\n\n${result}` }, { quoted: msg });
        } catch {
            await sock.sendMessage(jid, { text: "❌ Translation failed, try again" }, { quoted: msg });
        }
    }
};
