const yts = require("yt-search");
const axios = require("axios");

function findUrl(obj) {
  if (!obj || typeof obj !== "object") return null;
  for (const key of ["download", "dl", "url", "link", "audio"]) {
    if (typeof obj[key] === "string" && obj[key].startsWith("http")) return obj[key];
  }
  for (const val of Object.values(obj)) {
    const found = findUrl(val);
    if (found) return found;
  }
  return null;
}

async function getAudio(videoUrl) {
  const apis = [
    "https://ytdl-neww.vercel.app/api/v2/ytmp3?url=" + encodeURIComponent(videoUrl),
    "https://api.siputzx.my.id/api/d/ytmp3?url=" + encodeURIComponent(videoUrl)
  ];
  for (const api of apis) {
    try {
      const res = await axios.get(api, { timeout: 60000 });
      const dl = findUrl(res.data);
      if (dl) return dl;
    } catch (e) {
      console.log("API failed:", api, e.message);
    }
  }
  return null;
}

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
        text: "❌ Please write a song name.\nExample: *.play dil diyan gallan*"
      }, { quoted: msg });
    }

    try {
      await sock.sendMessage(jid, { text: "🔍 Searching..." }, { quoted: msg });

      const search = await yts(query);
      const video = search.videos[0];
      if (!video) {
        return sock.sendMessage(jid, { text: "❌ Song not found." }, { quoted: msg });
      }

      await sock.sendMessage(jid, {
        image: { url: video.thumbnail },
        caption: "🎵 *" + video.title + "*\n\n⏱ Duration: " + video.timestamp + "\n📺 Channel: " + video.author.name + "\n\n⬇️ Downloading, please wait..."
      }, { quoted: msg });

      const dl = await getAudio(video.url);
      if (!dl) throw new Error("Download link not found");

      await sock.sendMessage(jid, {
        audio: { url: dl },
        mimetype: "audio/mpeg",
        fileName: video.title + ".mp3"
      }, { quoted: msg });

    } catch (e) {
      console.log("Play error:", e.message);
      await sock.sendMessage(jid, {
        text: "❌ Download failed. Please try again later."
      }, { quoted: msg });
    }
  }
};
