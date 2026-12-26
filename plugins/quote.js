module.exports = {
    name: "quote",
    command: ["quote", "quotes"],
    category: "fun",
    desc: "Random quote",
    async execute(sock, msg) {
        const quotes = [
            "Mehnat itni khamoshi se karo ke kamyabi shor macha de.",
            "Waqt sab ka aata hai, bas sabar rakho.",
            "Girna haar nahi, gir kar na uthna haar hai.",
            "Apne khwabon ko chota mat samjho, logon ki soch choti hoti hai.",
            "Jo mil gaya usi ko muqaddar samjho, jo na mila us ka gham na karo.",
            "Khud par yakeen rakho, duniya khud maan jayegi."
        ];
        const q = quotes[Math.floor(Math.random() * quotes.length)];
        await sock.sendMessage(msg.key.remoteJid, { text: `💭 *QUOTE*\n\n"${q}"` }, { quoted: msg });
    }
};
