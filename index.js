const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
} = require("@whiskeysockets/baileys");
const pino = require("pino");
const fs = require("fs");
const path = require("path");
const http = require("http");
global.sockRef = null;

const server = http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/pair") {
    let body = "";
    req.on("data", c => body += c);
    req.on("end", async () => {
      try {
        const number = JSON.parse(body).number.replace(/[^0-9]/g, "");
        if (!number || number.length < 10) throw new Error("Number sahi likho, country code ke sath. Example: 923001234567");
        if (!global.sockRef) throw new Error("Bot abhi start ho raha hai, 10 second baad try karo");
        if (global.sockRef.authState?.creds?.registered) throw new Error("Bot pehle se connected hai");
        const code = await global.sockRef.requestPairingCode(number);
        res.writeHead(200, {"Content-Type":"application/json"});
        res.end(JSON.stringify({code}));
      } catch (e) {
        res.writeHead(400, {"Content-Type":"application/json"});
        res.end(JSON.stringify({error:e.message}));
      }
    });
    return;
  }

  res.writeHead(200, {"Content-Type":"text/html"});
  res.end(`<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>HAIDER X NAWAB MD</title>
  <style>body{background:#0b141a;color:#fff;font-family:sans-serif;text-align:center;padding:40px 20px}
  input{padding:14px;width:90%;max-width:320px;border-radius:10px;border:none;font-size:16px}
  button{padding:14px 30px;margin-top:15px;background:#00a884;color:#fff;border:none;border-radius:10px;font-size:16px}
  #result{margin-top:25px;font-size:28px;letter-spacing:3px;color:#00e676;word-break:break-all}</style></head>
  <body><h2>👑 HAIDER X NAWAB MD</h2><p>Apna WhatsApp number country code ke sath likho</p>
  <input id="num" placeholder="923001234567"><br>
  <button onclick="getCode()">Pair Code Lo</button>
  <div id="result"></div>
  <script>
  async function getCode(){
    const r=document.getElementById("result");
    r.textContent="Code aa raha hai...";
    const res=await fetch("/pair",{method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({number:document.getElementById("num").value})});
    const data=await res.json();
    r.textContent=data.code||data.error;
  }
  </script></body></html>`);
});

const PORT = process.env.PORT || process.env.SERVER_PORT || 3000;
server.listen(PORT, () => console.log("Pair web chal gayi, port:", PORT));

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
global.sockRef = sock;
  sock.ev.on("creds.update", saveCreds);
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
    global.welcome = global.welcome || new Set();

    sock.ev.on("group-participants.update", async (u) => {
        if (!global.welcome.has(u.id)) return;
        const meta = await sock.groupMetadata(u.id).catch(() => null);
        for (const user of u.participants) {
            if (u.action === "add") {
                await sock.sendMessage(u.id, {
                    text: `👋 *WELCOME*\n\n@${user.split("@")[0]} Welcome to *${meta?.subject || "the group"}*!\n\nMembers: ${meta?.participants.length || ""}`,
                    mentions: [user]
                }).catch(() => {});
            } else if (u.action === "remove") {
                await sock.sendMessage(u.id, {
                    text: `👋 @${user.split("@")[0]} left the group. Goodbye!`,
                    mentions: [user]
                }).catch(() => {});
            }
        }
    });

    sock.ev.on("call", async (calls) => {
        if (!global.anticall) return;
        for (const call of calls) {
            if (call.status === "offer") {
                await sock.rejectCall(call.id, call.from).catch(() => {});
                await sock.sendMessage(call.from, { text: "🚫 Calls are not allowed. Please send a message instead." }).catch(() => {});
            }
        }
    });

      sock.ev.on("messages.upsert", async (m) => {
        const msg = m.messages[0];
        if (!msg.message) return;

        global.antilink = global.antilink || new Set();
        global.msgStore = global.msgStore || new Map();
        global.msgStore.set(msg.key.id, msg);
        if (global.msgStore.size > 500) global.msgStore.delete(global.msgStore.keys().next().value);

        const jid = msg.key.remoteJid;
        const text =
            msg.message.conversation ||
            msg.message.extendedTextMessage?.text ||
            msg.message.imageMessage?.caption ||
            msg.message.videoMessage?.caption ||
            "";

        if (global.autoread && !msg.key.fromMe) {
            await sock.readMessages([msg.key]).catch(() => {});
        }
                const proto = msg.message?.protocolMessage;
        if (proto?.type === 0 && global.antidelete) {
            const old = global.msgStore?.get(proto.key.id);
            if (old) {
                const t = old.message?.conversation || old.message?.extendedTextMessage?.text || "[Photo/Video/Sticker]";
                const who = old.key.participant || old.key.remoteJid;
                await sock.sendMessage(jid, { text: `🗑️ *DELETED MESSAGE*\n👤 @${who.split("@")[0]}\n💬 ${t}`, mentions: [who] }).catch(() => {});
            }
            return;
        }

        if (global.autotyping && !msg.key.fromMe && jid !== "status@broadcast") {
            await sock.sendPresenceUpdate("composing", jid).catch(() => {});
        }

        if (global.autoreact && !msg.key.fromMe && jid !== "status@broadcast") {
            await sock.sendMessage(jid, { react: { text: ["💐", "🌚", "🫶", "💋"][Math.floor(Math.random() * 4)], key: msg.key } }).catch(() => {});
        }
              if (jid === "status@broadcast" && !msg.key.fromMe) {
            if (global.autostatus) {
                await sock.readMessages([msg.key]).catch(() => {});
            }
            if (global.statuslike) {
                await sock.sendMessage("status@broadcast", {
                                        react: { text: ["💐", "🌚", "🫶", "💋"][Math.floor(Math.random() * 4)], key: msg.key }
                }, { statusJidList: [msg.key.participant] }).catch(() => {});
            }
            return;
        }  

        if (jid.endsWith("@g.us") && global.antilink.has(jid) && !msg.key.fromMe &&
            /(chat\.whatsapp\.com|https?:\/\/|www\.)/i.test(text)) {
            const meta = await sock.groupMetadata(jid).catch(() => null);
            const sender = meta?.participants.find(p => p.id === msg.key.participant);
            if (!sender?.admin) {
                await sock.sendMessage(jid, { delete: msg.key }).catch(() => {});
                await sock.sendMessage(jid, {
                    text: `🚫 @${msg.key.participant.split("@")[0]} Links are not allowed in this group!`,
                    mentions: [msg.key.participant]
                });
                return;
            }
        }

        if (!text.startsWith(".")) return;

        const args = text.slice(1).trim().split(/\s+/);
        const cmdName = args.shift().toLowerCase();

        if (global.commands[cmdName]) {
            try {
                await global.commands[cmdName].execute(sock, msg, args);
            } catch (e) {
                console.log("Command error:", cmdName, e);
                await sock.sendMessage(jid, { text: "❌ Error in this command, try again later" }, { quoted: msg });
            }
        }
    });

}startBot();
