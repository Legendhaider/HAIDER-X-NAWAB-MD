module.exports = {
    name: "fact",
    command: ["fact", "facts"],
    category: "fun",
    desc: "Random fact",
    async execute(sock, msg) {
        const facts = [
            "Shehad kabhi kharab nahi hota. 3000 saal purana shehad bhi khaya ja sakta hai.",
            "Octopus ke 3 dil hote hain.",
            "Insan ke jism me itna loha hota hai ke ek choti keel ban sakti hai.",
            "Kele me halki si radioactivity hoti hai.",
            "Samandar ki gehrai me itna andhera hai ke wahan roshni pohanchti hi nahi.",
            "Ek din me tumhara dil takreeban 1 lakh dafa dharakta hai.",
            "Chand har saal Zameen se 3.8 cm door ho raha hai."
        ];
        const f = facts[Math.floor(Math.random() * facts.length)];
        await sock.sendMessage(msg.key.remoteJid, { text: `🧠 *FACT*\n\n${f}` }, { quoted: msg });
    }
};
