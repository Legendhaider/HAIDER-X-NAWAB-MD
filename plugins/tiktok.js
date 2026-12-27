const axios = require("axios");

module.exports = {
    name: "tiktok",
    command: ["tiktok", "tt", "ttdl"],
    category: "downloader",
    desc: "Download TikTok video without watermark",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        const url = args[0];

        if (!url || !url.includes("tiktok.com")) {
            return sock.sendMessage(jid, {
                text: "❌ TikTok ka link do\nExample: *.tiktok https://vt.tiktok.com/xxxxx*"
            }, { quoted: msg });
        }

        try {
            await sock.sendMessage(jid, { text: "⬇️ Downloading..." }, { quoted: msg });

            const api = await axios.post(
                "https://www.tikwm.com/api/",
                new URLSearchParams({ url: url, hd: "1" }),
                { timeout: 60000 }
            );

            const data = api.data?.data;
            if (!data) throw new Error("Video not found");

            const videoUrl = data.hdplay || data.play;

            await sock.sendMessage(jid, {
                video: { url: videoUrl },
                caption: `🎬 *${data.title || "TikTok Video"}*\n\n👤 @${data.author?.unique_id || ""}\n\n*HAIDER MD*`
            }, { quoted: msg });

        } catch (e) {
            console.log("TikTok error:", e.message);
            await sock.sendMessage(jid, { text: "❌ Video download nahi ho saki, link check kar ke dobara try karo" }, { quoted: msg });
        }
    }
};
