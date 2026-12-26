module.exports = {
    name: "runtime",
    command: ["runtime", "uptime"],
    category: "main",
    desc: "Bot kitni der se chal raha hai",
    async execute(sock, msg) {
        const s = Math.floor(process.uptime());
        const d = Math.floor(s / 86400);
        const h = Math.floor((s % 86400) / 3600);
        const m = Math.floor((s % 3600) / 60);
        const sec = s % 60;
        const text = `⏱️ *RUNTIME*

🤖 Bot chal raha hai: ${d}d ${h}h ${m}m ${sec}s se`;
        await sock.sendMessage(msg.key.remoteJid, { text }, { quoted: msg });
    }
};
