module.exports = {
    name: "statuslike",
    command: ["statuslike", "autostatuslike"],
    category: "owner",
    desc: "Auto like status on or off",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        if (!msg.key.fromMe) {
            return sock.sendMessage(jid, { text: "❌ Only owner can use this command" }, { quoted: msg });
        }
        const mode = (args?.[0] || "").toLowerCase();
        if (mode === "on") {
            global.statuslike = true;
            await sock.sendMessage(jid, { text: "✅ Auto status like has been turned ON ❤️" }, { quoted: msg });
        } else if (mode === "off") {
            global.statuslike = false;
            await sock.sendMessage(jid, { text: "❌ Auto status like has been turned OFF" }, { quoted: msg });
        } else {
            const status = global.statuslike ? "ON ✅" : "OFF ❌";
            await sock.sendMessage(jid, { text: `❤️ *AUTO STATUS LIKE*\n\nStatus: ${status}\n\nUse: .statuslike on\nUse: .statuslike off` }, { quoted: msg });
        }
    }
};
