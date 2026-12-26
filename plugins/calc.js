module.exports = {
    name: "calc",
    command: ["calc", "calculate"],
    category: "tools",
    desc: "Hisaab karo, misal .calc 25*4",
    async execute(sock, msg, args) {
        const q = (args || []).join(" ");
        if (!q) {
            return sock.sendMessage(msg.key.remoteJid, { text: "❌ Sawal likho, misal: .calc 25*4+10" }, { quoted: msg });
        }
        if (!/^[0-9+\-*/(). %]+$/.test(q)) {
            return sock.sendMessage(msg.key.remoteJid, { text: "❌ Sirf number aur + - * / istemal karo" }, { quoted: msg });
        }
        try {
            const ans = Function("return (" + q + ")")();
            await sock.sendMessage(msg.key.remoteJid, { text: `🧮 *CALC*\n\n${q} = *${ans}*` }, { quoted: msg });
        } catch {
            await sock.sendMessage(msg.key.remoteJid, { text: "❌ Sawal ghalat likha hai" }, { quoted: msg });
        }
    }
};
