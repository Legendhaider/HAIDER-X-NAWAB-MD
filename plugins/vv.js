module.exports = {
    name: "vv",
    command: ["vv", "viewonce"],
    category: "tools",
    desc: "Open view once media",
    async execute(sock, msg) {
        const jid = msg.key.remoteJid;
        const ctx = msg.message?.extendedTextMessage?.contextInfo;
        const quoted = ctx?.quotedMessage;
        if (!quoted) {
            return sock.sendMessage(jid, { text: "❌ Reply to a view once photo or video" }, { quoted: msg });
        }
        const inner = quoted.viewOnceMessageV2?.message || quoted.viewOnceMessage?.message || quoted;
        const type = inner.imageMessage ? "image" : inner.videoMessage ? "video" : null;
        if (!type) {
            return sock.sendMessage(jid, { text: "❌ This is not a view once photo or video" }, { quoted: msg });
        }
        try {
            const { downloadMediaMessage } = require("@whiskeysockets/baileys");
            const fakeMsg = { key: { remoteJid: jid, id: ctx.stanzaId, participant: ctx.participant }, message: inner };
            const buffer = await downloadMediaMessage(fakeMsg, "buffer", {});
            const caption = inner.imageMessage?.caption || inner.videoMessage?.caption || "";
            await sock.sendMessage(jid, { [type]: buffer, caption }, { quoted: msg });
        } catch (e) {
            await sock.sendMessage(jid, { text: "❌ Failed to open this view once media" }, { quoted: msg });
        }
    }
};
