global.welcome = global.welcome || new Set();

module.exports = {
    name: "welcome",
    command: ["welcome"],
    category: "group",
    desc: "Turn welcome message on or off",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        if (!jid.endsWith("@g.us")) {
            return sock.sendMessage(jid, { text: "❌ This command only works in groups" }, { quoted: msg });
        }
        const meta = await sock.groupMetadata(jid);
        const sender = meta.participants.find(p => p.id === msg.key.participant);
        if (!sender?.admin) {
            return sock.sendMessage(jid, { text: "❌ Only group admins can use this command" }, { quoted: msg });
        }
        const mode = (args?.[0] || "").toLowerCase();
        if (mode === "on") {
            global.welcome.add(jid);
            await sock.sendMessage(jid, { text: "✅ Welcome message has been turned ON" }, { quoted: msg });
        } else if (mode === "off") {
            global.welcome.delete(jid);
            await sock.sendMessage(jid, { text: "❌ Welcome message has been turned OFF" }, { quoted: msg });
        } else {
            const status = global.welcome.has(jid) ? "ON ✅" : "OFF ❌";
            await sock.sendMessage(jid, { text: `👋 *WELCOME*\n\nStatus: ${status}\n\nUse: .welcome on\nUse: .welcome off` }, { quoted: msg });
        }
    }
};
