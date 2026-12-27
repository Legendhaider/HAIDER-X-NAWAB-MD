const axios = require("axios");

function findUrl(obj) {
  if (!obj || typeof obj !== "object") return null;
  for (const key of ["downloadUrl", "download", "dl", "url", "link", "video"]) {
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
  const part = res.data.slice(match.index, match.index + 4000);
  const duration = part.match(/"lengthText":\{"accessibility":.*?"simpleText":"([^"]+)"/)?.[1] || "Unknown";
  const channel = part.match(/"ownerText":\{"runs":\[\{"text":"([^"]+)"/)?.[1] || "Unknown";
  return {
    title: match[2],
    duration: duration,
    channel: channel,
    url: "https://www.youtube.com/watch?v=" + match[1],
    thumbnail: "https://i.ytimg.com/vi/" + match[1] + "/hqdefault.jpg"
  };
}

async function getVideo(url) {
  const apis = [
    "https://ytdl-neww.vercel.app/api/v2/ytmp4?url=" + encodeURIComponent(url) + "&quality=360",
    "https://ytdl-neww.vercel.app/api/v3/ytmp4?url=" + encodeURIComponent(url) + "&quality=360",
    "https://ytdl-neww.vercel.app/api/ytmp4?url=" + encodeURIComponent(url) + "&quality=360"
  ];
  for (const api of apis) {
    try {
      const res = await axios.get(api, { timeout: 90000 });
      const link = findUrl(res.data);
      if (link) return link;
      console.log("Video API failed: no download link");
    } catch (e) {
      console.log("Video API failed:", e.response?.status || e.message);
    }
  }
  return null;
}

module.exports = {
  name: "video",
  command: ["video", "ytmp4", "mp4"],
  category: "downloader",
  desc: "Download video from YouTube",
  async execute(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const query = args.join(" ").trim();
    if (!query) {
      return sock.sendMessage(jid, { text: "❌ Video name ya link likho.\nExample: .video Pal Pal" }, { quoted: msg });
    }
    try {
      let video;
      if (query.includes("youtube.com") || query.includes("youtu.be")) {
        const id = query.match(/(?:v=|youtu\.be\/)([\w-]{11})/)?.[1];
        video = {
          title: "YouTube Video",
          duration: "Unknown",
          channel: "Unknown",
          url: query,
          thumbnail: id ? "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg" : null
        };
      } else {
        video = await searchYoutube(query);
      }

      const caption =
        "🎬 *" + video.title + "*\n\n" +
        "⏱️ Duration: " + video.duration + "\n" +
        "📺 Channel: " + video.channel + "\n\n" +
        "⬇️ Downloading, please wait...";

      if (video.thumbnail) {
        await sock.sendMessage(jid, { image: { url: video.thumbnail }, caption: caption }, { quoted: msg });
      } else {
        await sock.sendMessage(jid, { text: caption }, { quoted: msg });
      }

      const link = await getVideo(video.url);
      if (!link) throw new Error("all APIs failed");

      const file = await axios.get(link, { responseType: "arraybuffer", timeout: 180000 });

      await sock.sendMessage(jid, {
        video: Buffer.from(file.data),
        mimetype: "video/mp4",
        caption: "🎬 *" + video.title + "*"
      }, { quoted: msg });
    } catch (e) {
      console.log("Video error:", e.message);
      await sock.sendMessage(jid, { text: "❌ Download failed. Please try again later." }, { quoted: msg });
    }
  }
};
