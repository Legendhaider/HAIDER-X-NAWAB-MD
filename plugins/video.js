const yts = require("yt-search");
const axios = require("axios");

module.exports = {
    name: "video",
    command: ["video", "ytmp4", "ytvideo"],
    category: "downloader",
    desc: "Download YouTube video by name or link",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        const query = args.join(" ");

        if (!query) {
            return sock.sendMessage(jid, {
                text: "❌ Video ka naam ya link do\nExample: *.video dil diyan gallan*"
            }, { quoted: msg });
        }

        try {
            await sock.sendMessage(jid, { text: "🔍 Searching..." }, { quoted: msg });

            let video;
            if (query.includes("youtube.com") || query.includes("youtu.be")) {
                const search = await yts({ videoId: query.split("v=")[1]?.split("&")[0] || query.split("/").pop() });
                video = search;
            } else {
                const search = await yts(query);
                video = search.videos[0];
            }

            if (!video) {
                return sock.sendMessage(jid, { text: "❌ Video nahi mili" }, { quoted: msg });
            }

            await sock.sendMessage(jid, {
                image: { url: video.thumbnail },
                caption: `🎬 *${video.title}*\n\n⏱️ Duration: ${video.timestamp}\n\n⬇️ Downloading video...`
            }, { quoted: msg });

            const api = await axios.get(
                "https://api.siputzx.my.id/api/d/ytmp4?url=" + encodeURIComponent(video.url),
                { timeout: 90000 }
            );

            const dl = api.data?.data?.dl || api.data?.data?.download || api.data?.result?.download;
            if (!dl) throw new Error("Download link not found");

            await sock.sendMessage(jid, {
                video: { url: dl },
                caption: `🎬 *${video.title}*\n\n*HAIDER MD*`
            }, { quoted: msg });

        } catch (e) {
            console.log("Video error:", e.message);
            await sock.sendMessage(jid, { text: "❌ Video download nahi ho saki, choti video try karo" }, { quoted: msg });
        }
    }
};
