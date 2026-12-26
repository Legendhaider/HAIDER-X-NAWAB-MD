module.exports = {
    name: "tagall",
    command: ["tagall", "everyone"],
    category: "group",
    desc: "Tag all members",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        if (!jid.endsWith("@g.us")) {
            return sock.sendMessage(jid, { text: "❌ This command only works in groups" }, { quoted: msg });
        }
        const meta = await sock.groupMetadata(jid);
        const members = meta.participants.map(p => p.id);
        const text = (args && args.length ? args.join(" ") : "📢 *TAG ALL*") + "\n\n" +
            members.map(m => "@" + m.split("@")[0]).join("\n");
        await sock.sendMessage(jid, { text, mentions: members }, { quoted: msg });
    }
};
