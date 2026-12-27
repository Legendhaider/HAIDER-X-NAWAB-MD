const googleTTS = require("google-tts-api");

module.exports = {
    name: "tts",
    command: ["tts", "voice", "say"],
    category: "converter",
    desc: "Convert text to voice note",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        const text = args.join(" ");

        if (!text) {
            return sock.sendMessage(jid, {
                text: "❌ Kuch likho to sahi\nExample: *.tts Assalamualaikum bhai kese ho*"
            }, { quoted: msg });
        }

        if (text.length > 200) {
            return sock.sendMessage(jid, { text: "❌ Text 200 letters se chota rakho" }, { quoted: msg });
        }

        try {
            const isUrdu = /[\u0600-\u06FF]/.test(text);
            const url = googleTTS.getAudioUrl(text, {
                lang: isUrdu ? "ur" : "en",
                slow: false,
                host: "https://translate.google.com"
            });

            await sock.sendMessage(jid, {
                audio: { url: url },
                mimetype: "audio/mpeg",
                ptt: true
            }, { quoted: msg });

        } catch (e) {
            console.log("TTS error:", e.message);
            await sock.sendMessage(jid, { text: "❌ Voice nahi ban saki, dobara try karo" }, { quoted: msg });
        }
    }
};
