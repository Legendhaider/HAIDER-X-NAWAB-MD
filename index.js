// Host From New Repo*
const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, fetchLatestBaileysVersion } = require("@whiskeysockets/baileys");
const pino = require("pino");
const fs = require("fs");
const path = require("path");

const PREFIX = ".";
const plugins = new Map();

function loadPlugins() {
  const dir = path.join(__dirname, "plugins");
  if (!fs.existsSync(dir)) return;
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".js")) continue;
    const plugin = require(path.join(dir, file));
    const cmds = Array.isArray(plugin.command) ? plugin.command : [plugin.command];
    cmds.forEach(c => plugins.set(c, plugin));
  }
  console.log("Plugins loaded:", plugins.size);
}

async function startBot() {
  loadPlugins();
  const { state, saveCreds } = await useMultiFileAuthState("session");
  const { version } = await fetchLatestBaileysVersion();
  const sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: "silent" }),
    printQRInTerminal: true
  });

  sock.ev.on("creds.update", saveCreds);
  sock.ev.on("connection.update", (u) => {
    if (u.connection === "open") console.log("HAIDER X NAWAB MD connected");
    if (u.connection === "close") {
      const code = u.lastDisconnect?.error?.output?.statusCode;
      if (code !== DisconnectReason.loggedOut) startBot();
    }
  });

  sock.ev.on("messages.upsert", async ({ messages }) => {
    const msg = messages[0];
    if (!msg.message || msg.key.fromMe) return;
    const text = msg.message.conversation || msg.message.extendedTextMessage?.text || "";
    if (!text.startsWith(PREFIX)) return;
    const args = text.slice(PREFIX.length).trim().split(/\s+/);
    const cmd = args.shift().toLowerCase();
    const plugin = plugins.get(cmd);
    if (plugin) await plugin.execute(sock, msg, args);
  });
}

startBot();
