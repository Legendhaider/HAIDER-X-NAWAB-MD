module.exports = {
    name: "owner",
    command: ["owner", "creator"],
    category: "main",
    desc: "Owner ka number",
    async execute(sock, msg) {
        const text = `👑 *OWNER INFO*

👤 Name: LEGEND HAIDER
📱 Number: wa.me/923305209086
🤖 Bot: HAIDER X NAWAB MD`;
        await sock.sendMessage(msg.key.remoteJid, { text }, { quoted: msg });
    }
};
