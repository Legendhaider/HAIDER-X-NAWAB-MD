module.exports = {
    name: "add",
    command: ["add"],
    category: "group",
    desc: "Add a member to the group",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        if (!jid.endsWith("@g.us")) {
            return sock.sendMessage(jid, { text: "❌ This command only works in groups" }, { quoted: msg });
        }
        const number = (args || []).join("").replace(/[^0-9]/g, "");
        if (!number) {
            return sock.sendMessage(jid, { text: "❌ Enter a number with country code\nExample: .add 923001234567" }, { quoted: msg });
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
        const target = number + "@s.whatsapp.net";
        const res = await sock.groupParticipantsUpdate(jid, [target], "add");
        if (res?.[0]?.status === "200") {
            await sock.sendMessage(jid, { text: `✅ @${number} has been added`, mentions: [target] }, { quoted: msg });
        } else {
            await sock.sendMessage(jid, { text: "❌ Could not add this number. Their privacy settings may not allow it" }, { quoted: msg });
        }
    }
};
