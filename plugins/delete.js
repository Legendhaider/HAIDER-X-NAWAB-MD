module.exports = {
    name: "delete",
    command: ["delete", "del"],
    category: "group",
    desc: "Delete a message",
    async execute(sock, msg) {
        const jid = msg.key.remoteJid;
        const ctx = msg.message?.extendedTextMessage?.contextInfo;
        if (!ctx?.stanzaId) {
            return sock.sendMessage(jid, { text: "❌ Reply to a message to delete it" }, { quoted: msg });
        }
        const key = {
            remoteJid: jid,
            fromMe: ctx.participant === (sock.user.id.split(":")[0] + "@s.whatsapp.net"),
            id: ctx.stanzaId,
            participant: ctx.participant
        };
        await sock.sendMessage(jid, { delete: key });
    }
};
