module.exports = {
    name: "autostatus",
    command: ["autostatus", "autostatusseen"],
    category: "owner",
    desc: "Auto view status on or off",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        if (!msg.key.fromMe) {
            return sock.sendMessage(jid, { text: "❌ Only owner can use this command" }, { quoted: msg });
        }
        const mode = (args?.[0] || "").toLowerCase();
        if (mode === "on") {
            global.autostatus = true;
            await sock.sendMessage(jid, { text: "✅ Auto status seen has been turned ON" }, { quoted: msg });
        } else if (mode === "off") {
            global.autostatus = false;
            await sock.sendMessage(jid, { text: "❌ Auto status seen has been turned OFF" }, { quoted: msg });
        } else {
            const status = global.autostatus ? "ON ✅" : "OFF ❌";
            await sock.sendMessage(jid, { text: `👁️ *AUTO STATUS SEEN*\n\nStatus: ${status}\n\nUse: .autostatus on\nUse: .autostatus off` }, { quoted: msg });
        }
    }
};
