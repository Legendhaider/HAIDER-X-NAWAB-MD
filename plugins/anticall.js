module.exports = {
    name: "anticall",
    command: ["anticall"],
    category: "owner",
    desc: "Turn anticall on or off",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        if (!msg.key.fromMe) {
            return sock.sendMessage(jid, { text: "❌ Only owner can use this command" }, { quoted: msg });
        }
        const mode = (args?.[0] || "").toLowerCase();
        if (mode === "on") {
            global.anticall = true;
            await sock.sendMessage(jid, { text: "✅ Anticall has been turned ON\nCalls will be rejected automatically" }, { quoted: msg });
        } else if (mode === "off") {
            global.anticall = false;
            await sock.sendMessage(jid, { text: "❌ Anticall has been turned OFF" }, { quoted: msg });
        } else {
            const status = global.anticall ? "ON ✅" : "OFF ❌";
            await sock.sendMessage(jid, { text: `📵 *ANTICALL*\n\nStatus: ${status}\n\nUse: .anticall on\nUse: .anticall off` }, { quoted: msg });
        }
    }
};
