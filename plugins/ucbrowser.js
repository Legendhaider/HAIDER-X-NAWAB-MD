const axios = require("axios");
axios.defaults.headers.common["User-Agent"] = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)";

function findUrl(obj) {
  if (!obj || typeof obj !== "object") return null;
  for (const key of ["downloadUrl", "download", "dl", "url", "link", "audio", "video"]) {
    if (typeof obj[key] === "string" && obj[key].startsWith("http")) return obj[key];
  }
  for (const value of Object.values(obj)) {
    const found = findUrl(value);
    if (found) return found;
  }
  return null;
}

async function searchWeb(query) {
  try {
    const res = await axios.get("https://api.duckduckgo.com/", {
      params: { q: query, format: "json", no_html: 1, skip_disambig: 1 },
      timeout: 30000
    });
    if (res.data.AbstractText) {
      return {
        title: res.data.Heading || query,
        text: res.data.AbstractText,
        image: res.data.Image ? "https://duckduckgo.com" + res.data.Image : null,
        link: res.data.AbstractURL || ""
      };
    }
  } catch (e) { console.log("Search failed:", e.message); }

  const search = await axios.get("https://en.wikipedia.org/w/api.php", {
    params: { action: "query", list: "search", srsearch: query, srlimit: 1, format: "json" },
    timeout: 30000
  });
  const title = search.data?.query?.search?.[0]?.title;
  if (!title) return null;
  const page = await axios.get(
    "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(title),
    { timeout: 30000 }
  );
  return {
    title: page.data.title,
    text: page.data.extract,
    image: page.data.thumbnail?.source || null,
    link: page.data.content_urls?.desktop?.page || ""
  };
}

async function searchPics(query) {
  try {
    const res = await axios.get("https://api.openverse.org/v1/images/", {
      params: { q: query, page_size: 5 },
      timeout: 30000
    });
    const pics = (res.data?.results || []).map(p => p.url).filter(Boolean);
    if (pics.length) return pics;
  } catch (e) { console.log("Pic API failed:", e.message); }

  const res = await axios.get("https://commons.wikimedia.org/w/api.php", {
    params: {
      action: "query", format: "json", generator: "search",
      gsrsearch: query + " filetype:bitmap", gsrnamespace: 6, gsrlimit: 5,
      prop: "imageinfo", iiprop: "url", iiurlwidth: 800
    },
    timeout: 30000
  });
  const pages = Object.values(res.data?.query?.pages || {});
  return pages.map(p => p.imageinfo?.[0]?.thumburl).filter(Boolean);
}

async function searchYoutube(query) {
  const res = await axios.get("https://www.youtube.com/results", {
    params: { search_query: query },
    timeout: 30000
  });
  const match = res.data.match(/"videoId":"([\w-]{11})".*?"title":\{"runs":\[\{"text":"([^"]+)"/);
  if (!match) throw new Error("not found");
  return {
    title: match[2],
    url: "https://www.youtube.com/watch?v=" + match[1],
    thumbnail: "https://i.ytimg.com/vi/" + match[1] + "/hqdefault.jpg"
  };
}

async function downloadYoutube(url, type) {
  const kind = type === "song" ? "ytmp3" : "ytmp4";
  const extra = type === "song" ? "&quality=128" : "&quality=360";
  const apis = [
    "https://ytdl-neww.vercel.app/api/v2/" + kind + "?url=" + encodeURIComponent(url) + extra,
    "https://ytdl-neww.vercel.app/api/v3/" + kind + "?url=" + encodeURIComponent(url) + extra
  ];
  for (const api of apis) {
    try {
      const res = await axios.get(api, { timeout: 90000 });
      const link = findUrl(res.data);
      if (link) return link;
    } catch (e) { console.log("Download API failed:", e.response?.status || e.message); }
  }
  return null;
}

module.exports = {
  name: "ucbrowser",
  command: ["uc", "search", "google"],
  category: "tools",
  desc: "Search, pics, song and video in one command",
  async execute(sock, msg, args) {
    const jid = msg.key.remoteJid;
    let mode = "search";
    const first = (args[0] || "").toLowerCase();
    if (["video", "mp4"].includes(first)) { mode = "video"; args.shift(); }
    else if (["song", "play", "mp3"].includes(first)) { mode = "song"; args.shift(); }
    else if (["pic", "pics", "image", "photo"].includes(first)) { mode = "pic"; args.shift(); }

    const query = args.join(" ").trim();
    if (!query) {
      return sock.sendMessage(jid, {
        text: "🌐 *UC Browser*\n\n.uc Pakistan\n.uc pic cat\n.uc song Pal Pal\n.uc video Pal Pal"
      }, { quoted: msg });
    }

    try {
      if (mode === "pic") {
        await sock.sendMessage(jid, { text: "🖼️ Searching pics: *" + query + "*" }, { quoted: msg });
        const pics = await searchPics(query);
        if (!pics.length) throw new Error("no pics");
        for (const pic of pics.slice(0, 3)) {
          await sock.sendMessage(jid, { image: { url: pic }, caption: "🖼️ " + query }, { quoted: msg });
        }
        return;
      }

      if (mode === "song" || mode === "video") {
        const video = await searchYoutube(query);
        await sock.sendMessage(jid, {
          image: { url: video.thumbnail },
          caption: (mode === "song" ? "🎵 *" : "🎬 *") + video.title + "*\n\n⬇️ Downloading, please wait..."
        }, { quoted: msg });

        const link = await downloadYoutube(video.url, mode);
        if (!link) throw new Error("download failed");
        const file = await axios.get(link, { responseType: "arraybuffer", timeout: 180000 });

        if (mode === "song") {
          await sock.sendMessage(jid, {
            audio: Buffer.from(file.data), mimetype: "audio/mpeg",
            fileName: video.title + ".mp3", ptt: false
          }, { quoted: msg });
        } else {
          await sock.sendMessage(jid, {
            video: Buffer.from(file.data), mimetype: "video/mp4",
            caption: "🎬 *" + video.title + "*"
          }, { quoted: msg });
        }
        return;
      }

      await sock.sendMessage(jid, { text: "🔍 Searching: *" + query + "*" }, { quoted: msg });
      const result = await searchWeb(query);
      if (!result) throw new Error("no result");
      const caption = "🌐 *" + result.title + "*\n\n" + result.text + "\n\n" + (result.link ? "🔗 " + result.link : "");
      if (result.image) {
        await sock.sendMessage(jid, { image: { url: result.image }, caption: caption }, { quoted: msg });
      } else {
        await sock.sendMessage(jid, { text: caption }, { quoted: msg });
      }
    } catch (e) {
      console.log("UC error:", e.message);
      await sock.sendMessage(jid, { text: "❌ Nothing found or download failed. Please try again." }, { quoted: msg });
    }
  }
};
