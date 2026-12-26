module.exports = {
    name: "link",
    command: ["link", "grouplink", "invite"],
    category: "group",
    desc: "Get the group invite link",
    async execute(sock, msg) {
        const jid = msg.key.remoteJid;
        if (!jid.endsWith("@g.us")) {
            return sock.sendMessage(jid, { text: "❌ This command only works in groups" }, { quoted: msg });
        }
        const meta = await sock.groupMetadata(jid);
        const botId = sock.user.id.split(":")[0] + "@s.whatsapp.net";
        const bot = meta.participants.find(p => p.id === botId);
        if (!bot?.admin) {
            return sock.sendMessage(jid, { text: "❌ Make the bot an admin first" }, { quoted: msg });
        }
        const code = await sock.groupInviteCode(jid);
        await sock.sendMessage(jid, { text: `🔗 *GROUP LINK*\n\nhttps://chat.whatsapp.com/${code}` }, { quoted: msg });
    }
};
