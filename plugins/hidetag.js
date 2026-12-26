module.exports = {
    name: "hidetag",
    command: ["hidetag", "htag"],
    category: "group",
    desc: "Tag all members secretly",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        if (!jid.endsWith("@g.us")) {
            return sock.sendMessage(jid, { text: "❌ This command only works in groups" }, { quoted: msg });
        }
        const meta = await sock.groupMetadata(jid);
        const members = meta.participants.map(p => p.id);
        const text = args && args.length ? args.join(" ") : "📢 Hello everyone!";
        await sock.sendMessage(jid, { text, mentions: members });
    }
};
