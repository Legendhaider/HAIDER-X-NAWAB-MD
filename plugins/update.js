const axios = require('axios');
const AdmZip = require('adm-zip');
const fs = require('fs');
const path = require('path');

module.exports = {
  name: 'update',
  command: ['update'],
  category: 'owner',
  desc: 'Update bot from GitHub',
  async execute(sock, msg) {
    if (!msg.key.fromMe) {
      return sock.sendMessage(msg.key.remoteJid, {
        text: '❌ Ye command sirf owner ke liye hai.'
      }, { quoted: msg });
    }

    await sock.sendMessage(msg.key.remoteJid, {
      text: '⏳ GitHub se update le raha hun...'
    }, { quoted: msg });

    try {
      const url = 'https://codeload.github.com/Legendhaider/HAIDER-X-NAWAB-MD/zip/refs/heads/main';
      const res = await axios.get(url, { responseType: 'arraybuffer' });
      const zip = new AdmZip(Buffer.from(res.data));
      const root = path.join(__dirname, '..');
      let count = 0;

      for (const entry of zip.getEntries()) {
        if (entry.isDirectory) continue;
        const name = entry.entryName.split('/').slice(1).join('/');
        if (!name) continue;
        if (name.startsWith('session/')) continue;
        if (name.startsWith('node_modules/')) continue;
        if (name === 'config.js') continue;
        if (name === '.env') continue;

        const dest = path.join(root, name);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, entry.getData());
        count++;
      }

      await sock.sendMessage(msg.key.remoteJid, {
        text: '✅ Update ho gaya, ' + count + ' files aa gayin.\nAb Katabump se bot Restart karo.'
      }, { quoted: msg });
    } catch (e) {
      await sock.sendMessage(msg.key.remoteJid, {
        text: '❌ Update fail: ' + e.message
      }, { quoted: msg });
    }
  }
};
