module.exports = {
      name: "ping",
  command: ["ping", "alive"],
  category: "main",
  desc: "Bot speed check",
  async execute(sock, msg) {
    const start = Date.now();
    await sock.sendMessage(msg.key.remoteJid, {
      text: "🏓 Pong!\n⚡ Speed: " + (Date.now() - start) + "ms\n🤖 HAIDER X NAWAB MD"
    }, { quoted: msg });
  }
};
