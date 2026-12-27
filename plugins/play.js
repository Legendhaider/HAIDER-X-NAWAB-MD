const axios = require("axios");

function findUrl(obj) {
  if (!obj || typeof obj !== "object") return null;
  for (const key of ["downloadUrl", "download", "dl", "url", "link", "audio"]) {
    if (typeof obj[key] === "string" && obj[key].startsWith("http")) return obj[key];
  }
  for (const value of Object.values(obj)) {
    const found = findUrl(value);
    if (found) return found;
  }
  return null;
}

async function searchYoutube(query) {
  const res = await axios.get("https://www.youtube.com/results", {
    params: { search_query: query },
    headers: { "User-Agent": "Mozilla/5.0" },
    timeout: 30000
  });
  const match = res.data.match(/"videoId":"([\w-]{11})".*?"title":\{"runs":\[\{"text":"([^"]+)"/);
  if (!match) throw new Error("video not found");
  return {
    id: match[1],
    title: match[2],
    url: "https://www.youtube.com/watch?v=" + match[1]
  };
}

async function getAudio(url) {
  const apis = [
    "https://ytdl-neww.vercel.app/api/v2/ytmp3?url=" + encodeURIComponent(url) + "&quality=128",
    "https://ytdl-neww.vercel.app/api/v3/ytmp3?url=" + encodeURIComponent(url),
    "https://ytdl-neww.vercel.app/api/ytmp3?url=" + encodeURIComponent(url)
  ];
  for (const api of apis) {
    try {
      console.log("Trying API:", api);
      const res = await axios.get(api, { timeout: 90000 });
      const link = findUrl(res.data);
      if (link) return link;
      console.log("API failed: no download link", JSON.stringify(res.data).slice(0, 300));
    } catch (e) {
      console.log("API failed:", e.response?.status || e.message);
    }
  }
  return null;
}

module.exports = {
  name: "play",
  command: ["play", "song", "mp3"],
  category: "downloader",
  desc: "Download song from YouTube",
  async execute(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const query = args.join(" ").trim();
    if (!query) {
      return sock.sendMessage(jid, { text: "❌ Song name likho.\nExample: .play Tum Hi Ho" }, { quoted: msg });
    }
    try {
      await sock.sendMessage(jid, { text: "🔍 Searching: *" + query + "*" }, { quoted: msg });

      let video;
      if (query.includes("youtube.com") || query.includes("youtu.be")) {
        video = { title: "YouTube Song", url: query };
      } else {
        video = await searchYoutube(query);
      }

      await sock.sendMessage(jid, { text: "⬇️ Downloading: *" + video.title + "*" }, { quoted: msg });

      const link = await getAudio(video.url);
      if (!link) throw new Error("all APIs failed");

      const audio = await axios.get(link, { responseType: "arraybuffer", timeout: 120000 });

      await sock.sendMessage(jid, {
        audio: Buffer.from(audio.data),
        mimetype: "audio/mpeg",
        fileName: video.title + ".mp3",
        ptt: false
      }, { quoted: msg });
    } catch (e) {
      console.log("Play error:", e.message);
      await sock.sendMessage(jid, { text: "❌ Song download nahi hua, dobara try karo." }, { quoted: msg });
    }
  }
};
