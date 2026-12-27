module.exports = {
  name: "ucbrowser",
  command: ["ucbrowser", "uc"],
  category: "tools",
  desc: "UC Browser download link",
  async execute(sock, msg, args) {
    const jid = msg.key.remoteJid;
    const text =
      "🌐 *UC Browser*\n\n" +
      "Fast browsing, video download aur ad block ke sath.\n\n" +
      "📱 *Android:*\n" +
      "https://play.google.com/store/apps/details?id=com.UCMobile.intl\n\n" +
      "🍎 *iPhone:*\n" +
      "https://apps.apple.com/app/uc-browser/id438871187\n\n" +
      "💻 *PC / Official Website:*\n" +
      "https://www.ucweb.com";

    await sock.sendMessage(jid, { text: text }, { quoted: msg });
  }
};
