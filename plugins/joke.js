module.exports = {
    name: "joke",
    command: ["joke", "jokes"],
    category: "fun",
    desc: "Random joke",
    async execute(sock, msg) {
        const jokes = [
            "Teacher: Homework kyun nahi kiya?\nStudent: Sir, light chali gayi thi.\nTeacher: To mombatti jala lete.\nStudent: Sir, maachis mandir me thi.\nTeacher: To le aate.\nStudent: Sir, nahaya nahi tha.\nTeacher: Kyun?\nStudent: Sir, pani nahi tha.\nTeacher: Pani kyun nahi tha?\nStudent: Sir, motor nahi chal rahi thi.\nTeacher: Motor kyun nahi chal rahi thi?\nStudent: Sir, bataya to tha, light chali gayi thi 😂",
            "Pappu doctor ke paas gaya: Doctor sahab, mujhe bhoolne ki bimari hai.\nDoctor: Kab se hai?\nPappu: Kya kab se hai? 😂",
            "Biwi: Suno, mujhe ek nayi gaari chahiye.\nShohar: Pehle wali ko kya hua?\nBiwi: Wo to tum ne abhi tak di hi nahi 😂",
            "Ek aadmi bank gaya aur bola: Mujhe loan chahiye.\nBank wala: Kis liye?\nAadmi: Pichla loan wapis karne ke liye 😂"
        ];
        const j = jokes[Math.floor(Math.random() * jokes.length)];
        await sock.sendMessage(msg.key.remoteJid, { text: `😂 *JOKE*\n\n${j}` }, { quoted: msg });
    }
};
