const { Sticker, StickerTypes } = require("wa-sticker-formatter");
const { downloadMediaMessage } = require("@whiskeysockets/baileys");

module.exports = {
    name: "sticker",
    command: ["sticker", "s", "stiker"],
    category: "converter",
    desc: "Make sticker from photo or video",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;

        const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
        const media = quoted || msg.message;

        const isImage = !!media?.imageMessage;
        const isVideo = !!media?.videoMessage;

        if (!isImage && !isVideo) {
            return sock.sendMessage(jid, {
                text: "❌ Photo ya video par reply kar ke *.sticker* likho\nYa photo ke caption me *.sticker* likh kar bhejo"
            }, { quoted: msg });
        }

        if (isVideo && media.videoMessage.seconds > 10) {
            return sock.sendMessage(jid, { text: "❌ Video 10 second se choti honi chahiye" }, { quoted: msg });
        }

        try {
            const target = quoted
                ? { key: msg.key, message: quoted }
                : msg;

            const buffer = await downloadMediaMessage(target, "buffer", {});

            const sticker = new Sticker(buffer, {
                pack: "HAIDER X NAWAB MD",
                author: "Haider",
                type: StickerTypes.FULL,
                quality: 70
            });

            await sock.sendMessage(jid, { sticker: await sticker.toBuffer() }, { quoted: msg });
        } catch (e) {
            console.log("Sticker error:", e);
            await sock.sendMessage(jid, { text: "❌ Sticker nahi ban saka, dusri photo try karo" }, { quoted: msg });
        }
    }
};
