module.exports = {
    name: "autoread",
    command: ["autoread"],
    category: "owner",
    desc: "Turn autoread on or off",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        if (!msg.key.fromMe) {
            return sock.sendMessage(jid, { text: "❌ Only owner can use this command" }, { quoted: msg });
        }
        const mode = (args?.[0] || "").toLowerCase();
        if (mode === "on") {
            global.autoread = true;
            await sock.sendMessage(jid, { text: "✅ Autoread has been turned ON\nAll messages will get blue tick" }, { quoted: msg });
        } else if (mode === "off") {
            global.autoread = false;
            await sock.sendMessage(jid, { text: "❌ Autoread has been turned OFF" }, { quoted: msg });
        } else {
            const status = global.autoread ? "ON ✅" : "OFF ❌";
            await sock.sendMessage(jid, { text: `👀 *AUTOREAD*\n\nStatus: ${status}\n\nUse: .autoread on\nUse: .autoread off` }, { quoted: msg });
        }
    }
};
