global.antilink = global.antilink || new Set();

module.exports = {
    name: "antilink",
    command: ["antilink"],
    category: "group",
    desc: "Turn antilink on or off",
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
            global.antilink.add(jid);
            await sock.sendMessage(jid, { text: "✅ Antilink has been turned ON\nLinks will be deleted automatically" }, { quoted: msg });
        } else if (mode === "off") {
            global.antilink.delete(jid);
            await sock.sendMessage(jid, { text: "❌ Antilink has been turned OFF" }, { quoted: msg });
        } else {
            const status = global.antilink.has(jid) ? "ON ✅" : "OFF ❌";
            await sock.sendMessage(jid, { text: `🔗 *ANTILINK*\n\nStatus: ${status}\n\nUse: .antilink on\nUse: .antilink off` }, { quoted: msg });
        }
    }
};
