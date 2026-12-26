module.exports = {
    name: "admins",
    command: ["admins", "adminlist"],
    category: "group",
    desc: "List of group admins",
    async execute(sock, msg) {
        const jid = msg.key.remoteJid;
        if (!jid.endsWith("@g.us")) {
            return sock.sendMessage(jid, { text: "❌ This command only works in groups" }, { quoted: msg });
        }
        const meta = await sock.groupMetadata(jid);
        const admins = meta.participants.filter(p => p.admin);
        const text = `👑 *GROUP ADMINS*\n\nTotal: ${admins.length}\n\n` +
            admins.map((a, i) => `${i + 1}. @${a.id.split("@")[0]}${a.admin === "superadmin" ? " 👑" : ""}`).join("\n");
        await sock.sendMessage(jid, { text, mentions: admins.map(a => a.id) }, { quoted: msg });
    }
};
