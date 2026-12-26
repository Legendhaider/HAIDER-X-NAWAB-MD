module.exports = {
    name: "demote",
    command: ["demote"],
    category: "group",
    desc: "Remove admin from a member",
    async execute(sock, msg) {
        const jid = msg.key.remoteJid;
        if (!jid.endsWith("@g.us")) {
            return sock.sendMessage(jid, { text: "❌ This command only works in groups" }, { quoted: msg });
        }
        const ctx = msg.message?.extendedTextMessage?.contextInfo;
        const target = ctx?.mentionedJid?.[0] || ctx?.participant;
        if (!target) {
            return sock.sendMessage(jid, { text: "❌ Tag a member or reply to their message\nExample: .demote @user" }, { quoted: msg });
        }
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
        await sock.groupParticipantsUpdate(jid, [target], "demote");
        await sock.sendMessage(jid, { text: `✅ @${target.split("@")[0]} is no longer an admin`, mentions: [target] }, { quoted: msg });
    }
};
