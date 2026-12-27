const axios = require("axios");
const fs = require("fs");
const os = require("os");
const path = require("path");
const ffmpeg = require("fluent-ffmpeg");
ffmpeg.setFfmpegPath(require("ffmpeg-static"));

async function gifToMp4(url) {
  const res = await axios.get(url, { responseType: "arraybuffer", timeout: 30000 });
  const input = path.join(os.tmpdir(), "in_" + Date.now() + ".gif");
  const output = path.join(os.tmpdir(), "out_" + Date.now() + ".mp4");
  fs.writeFileSync(input, Buffer.from(res.data));
  await new Promise((resolve, reject) => {
    ffmpeg(input)
      .outputOptions(["-movflags faststart", "-pix_fmt yuv420p", "-vf scale=trunc(iw/2)*2:trunc(ih/2)*2"])
      .save(output)
      .on("end", resolve)
      .on("error", reject);
  });
  const buffer = fs.readFileSync(output);
  fs.unlinkSync(input);
  fs.unlinkSync(output);
  return buffer;
}

module.exports = {
  name: "slap",
  command: ["slap"],
  category: "fun",
  desc: "Anime slap gif",
  async execute(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const sender = msg.key.participant || msg.key.remoteJid;
    let target = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]
      || msg.message?.extendedTextMessage?.contextInfo?.participant;
    try {
      const api = await axios.get("https://nekos.best/api/v2/slap", { timeout: 30000 });
      const gif = api.data?.results?.[0]?.url;
      if (!gif) throw new Error("gif not found");
      const video = await gifToMp4(gif);
      const caption = target
        ? "@" + sender.split("@")[0] + " slapped @" + target.split("@")[0] + " 👋"
        : "@" + sender.split("@")[0] + " sent a slap 👋";
      await sock.sendMessage(jid, {
        video: video,
        gifPlayback: true,
        caption: caption,
        mentions: target ? [sender, target] : [sender]
      }, { quoted: msg });
    } catch (e) {
      console.log("Slap error:", e.message);
      await sock.sendMessage(jid, { text: "❌ Could not load GIF, please try again." }, { quoted: msg });
    }
  }
};
