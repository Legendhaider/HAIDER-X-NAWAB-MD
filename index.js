const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
} = require("@whiskeysockets/baileys");
const pino = require("pino");
const fs = require("fs");
const path = require("path");

// HAIDER X NAWAB MD ke channels
const CHANNELS = [
  "120363435036378672@newsletter",
  "120363416415165980@newsletter",
];

global.commands = {};
for (const file of fs.readdirSync("./plugins")) {
  if (file.endsWith(".js")) {
    const cmd = require(path.join(__dirname, "plugins", file));
        const names = Array.isArray(cmd.command) ? cmd.command : [cmd.name];
    for (const n of names) global.commands[n] = cmd;
  }
}
console.log("Commands loaded:", Object.keys(global.commands));

let channelsFollowed = false;

async function startBot() {
  const { version } = await fetchLatestBaileysVersion();
  const { state, saveCreds } = await useMultiFileAuthState("session");

  const sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: "silent" }),
    printQRInTerminal: true,
  });

  sock.ev.on("creds.update", saveCreds);
    if (!state.creds.registered) {
    setTimeout(async () => {
      const code = await sock.requestPairingCode("923305209086");
      console.log("PAIRING CODE:", code);
    }, 3000);
  }

  sock.ev.on("connection.update", async (u) => {
    const { connection, lastDisconnect } = u;
    if (connection === "close") {
      const shouldReconnect =
        lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
      if (shouldReconnect) startBot();
    } else if (connection === "open") {
      console.log("HAIDER X NAWAB MD connected");

      if (!channelsFollowed) {
        channelsFollowed = true;
        for (const id of CHANNELS) {
          try {
            await sock.newsletterFollow(id);
            console.log("Channel followed:", id);
          } catch (e) {
            console.log("Channel follow failed:", id);
          }
        }
      }
    }
  });

  sock.ev.on("messages.upsert", async (m) => {
    const msg = m.messages[0];
    if (!msg.message) return;

    const text =
      msg.message.conversation ||
      msg.message.extendedTextMessage?.text ||
      "";
        console.log("MSG:", text, Object.keys(global.commands));
    if (!text.startsWith(".")) return;

    const args = text.slice(1).trim().split(/\s+/);
    const cmdName = args.shift().toLowerCase();

    if (global.commands[cmdName]) {
      await global.commands[cmdName].execute(sock, msg, args);
    }
  });
}

startBot();
