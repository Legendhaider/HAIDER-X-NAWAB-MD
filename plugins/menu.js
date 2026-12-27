
const fs = require('fs');
const path = require('path');

module.exports = {
  name: 'menu',
  command: ['menu', 'help', 'allmenu'],
  category: 'main',
  desc: 'Show bot menu',
  async execute(sock, msg) {
    const menu = `
╭━━━〔 *HAIDER X NAWAB MD* 〕━━━┈⊷
┃ 👑 *Owner:* Haider
┃ ⚡ *Prefix:* .
┃ 📦 *Commands:* 70+
╰━━━━━━━━━━━━━━┈⊷

╭━━〔 *MAIN* 〕━━┈⊷
┃ .menu  .ping  .alive
┃ .owner  .runtime
╰━━━━━━━━━━━━━━┈⊷

╭━━〔 *AI* 〕━━┈⊷
┃ .ai  .imagine
╰━━━━━━━━━━━━━━┈⊷

╭━━〔 *FUN* 〕━━┈⊷
┃ .kiss  .hug  .slap
┃ .pat  .poke  .bite
┃ .cuddle  .dance  .wink
┃ .joke  .fact  .quote
╰━━━━━━━━━━━━━━┈⊷

╭━━〔 *GROUP* 〕━━┈⊷
┃ .add  .kick
┃ .promote  .demote
┃ .mute  .unmute
┃ .tagall  .hidetag
┃ .admins  .link
┃ .welcome  .antilink
┃ .antidelete
╰━━━━━━━━━━━━━━┈⊷

╭━━〔 *DOWNLOAD* 〕━━┈⊷
┃ .play  .video
┃ .tiktok  .facebook
┃ .instagram
╰━━━━━━━━━━━━━━┈⊷

╭━━〔 *MEDIA / TOOLS* 〕━━┈⊷
┃ .sticker  .take  .toimg
┃ .tourl  .vv  .tts
┃ .translate  .lyrics
┃ .weather  .wiki
┃ .calc  .getpp
╰━━━━━━━━━━━━━━┈⊷

╭━━〔 *ISLAMIC* 〕━━┈⊷
┃ .prayer  .azan
╰━━━━━━━━━━━━━━┈⊷

╭━━〔 *OWNER* 〕━━┈⊷
┃ .block  .unblock
┃ .broadcast  .delete
┃ .anticall  .autoreact
┃ .autoread  .autostatus
┃ .autotyping  .statuslike
┃ .update
╰━━━━━━━━━━━━━━┈⊷

> *HAIDER X NAWAB MD* 🔥
`;

    const imgPath = path.join(__dirname, '..', 'menu.jpg');

    if (fs.existsSync(imgPath)) {
      await sock.sendMessage(msg.key.remoteJid, {
        image: fs.readFileSync(imgPath),
        caption: menu
      }, { quoted: msg });
    } else {
      await sock.sendMessage(msg.key.remoteJid, {
        text: menu
      }, { quoted: msg });
    }
  }
};
