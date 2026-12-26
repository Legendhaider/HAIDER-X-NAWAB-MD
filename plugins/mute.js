module.exports = {
    name: "mute",
    command: ["mute", "unmute", "close", "open"],
    category: "group",
    desc: "Mute or unmute the group",
    async execute(sock, msg) {
        const jid = msg.key.remoteJid;
        if (!jid.endsWith("@g.us")) {
            return sock.sendMessage(jid, { text: "❌ This command only works in groups" }, { quoted: msg });
        }
        const body = msg.message?.conversation || msg.message?.extendedTextMessage?.text || "";
        const cmd = body.trim().split(/\s+/)[0].slice(1).toLowerCase();
        const meta = await sock.groupMetadata(jid);
        const botId = sock.user.id.split(":")[0] + "@s.whatsapp.net";
        const bot = meta.participants.find(p => p.id === botId);
        const sender = meta.participants.find(p => p.id === msg.key.participant);
        if (!bot?.admin) {
            return sock.sendMessage(jid, { text: "❌ Make the bot an admin first" }, { quoted: msg });
        }
        if (!sender?.admin) {
            return sock.sendMessage(jid, { text: "❌ Only group admins can use this command" }, { quoted: msg });
        }
        if (cmd === "mute" || cmd === "close") {
            await sock.groupSettingUpdate(jid, "announcement");
            await sock.sendMessage(jid, { text: "🔇 Group has been muted. Only admins can send messages now" }, { quoted: msg });
        } else {
            await sock.groupSettingUpdate(jid, "not_announcement");
            await sock.sendMessage(jid, { text: "🔊 Group has been unmuted. Everyone can send messages now" }, { quoted: msg });
        }
    }
};
