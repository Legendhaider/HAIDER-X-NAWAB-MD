const axios=require("axios");
module.exports={name:"slap",command:["slap"],category:"fun",desc:"Anime slap GIF",
async execute(sock,msg){const jid=msg.key.remoteJid;
const sender=msg.key.participant||jid;
const target=msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]||msg.message?.extendedTextMessage?.contextInfo?.participant;
try{const api=await axios.get("https://nekos.best/api/v2/slap",{timeout:30000});
await sock.sendMessage(jid,{video:{url:api.data.results[0].url},gifPlayback:true,
caption:target?`👋 @${sender.split("@")[0]} ne @${target.split("@")[0]} ko thappar mara 😂`:`👋 @${sender.split("@")[0]} ne thappar mara 😂`,
mentions:target?[sender,target]:[sender]},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:"❌ GIF nahi aa saki, dobara try karo"},{quoted:msg});}}};
