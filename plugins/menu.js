module.exports = {
      name: "menu",
  command: ["menu", "help", "list"],
  category: "main",
  desc: "Bot menu",
  async execute(sock, msg) {
    const menu = `
╭━━━〔 *HAIDER X NAWAB MD* 〕━━━┈⊷
┃ 👑 Owner: LEGEND HAIDER
┃ ⚡ Prefix: [ . ]
┃ 🤖 Commands: Growing Daily
╰━━━━━━━━━━━━━━━┈⊷

╭━━━〔 *MAIN MENU* 〕━━━┈⊷
┃ .menu
┃ .ping
┃ .alive
┃ .owner
┃ .runtime
╰━━━━━━━━━━━━━━━┈⊷

> Powered by HAIDER X NAWAB`;
    await sock.sendMessage(msg.key.remoteJid, { text: menu }, { quoted: msg });
  }
};
