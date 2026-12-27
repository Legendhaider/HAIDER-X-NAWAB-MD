const yts = require("yt-search");
const axios = require("axios");

module.exports = {
    name: "play",
    command: ["play", "song", "audio"],
    category: "downloader",
    desc: "Download song by name",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        const query = args.join(" ");

        if (!query) {
            return sock.sendMessage(jid, {
                text: "❌ Gane ka naam likho\nExample: *.play dil diyan gallan*"
            }, { quoted: msg });
        }

        try {
            await sock.sendMessage(jid, { text: "🔍 Searching..." }, { quoted: msg });

            const search = await yts(query);
            const video = search.videos[0];
            if (!video) {
                return sock.sendMessage(jid, { text: "❌ Gana nahi mila" }, { quoted: msg });
            }

            await sock.sendMessage(jid, {
                image: { url: video.thumbnail },
                caption: `🎵 *${video.title}*\n\n⏱️ Duration: ${video.timestamp}\n👤 Channel: ${video.author.name}\n\n⬇️ Downloading audio...`
            }, { quoted: msg });

            const api = await axios.get(
                "https://api.siputzx.my.id/api/d/ytmp3?url=" + encodeURIComponent(video.url),
                { timeout: 60000 }
            );

            const dl = api.data?.data?.dl || api.data?.data?.download || api.data?.result?.download;
            if (!dl) throw new Error("Download link not found");

            await sock.sendMessage(jid, {
                audio: { url: dl },
                mimetype: "audio/mpeg",
                fileName: video.title + ".mp3"
            }, { quoted: msg });

        } catch (e) {
            console.log("Play error:", e.message);
            await sock.sendMessage(jid, { text: "❌ Gana download nahi ho saka, thodi der baad try karo" }, { quoted: msg });
        }
    }
};
