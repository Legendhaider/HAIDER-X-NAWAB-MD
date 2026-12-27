const axios=require("axios");
module.exports={name:"poke",command:["poke"],category:"fun",desc:"Anime poke GIF",
async execute(sock,msg){const jid=msg.key.remoteJid;
const sender=msg.key.participant||jid;
const target=msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]||msg.message?.extendedTextMessage?.contextInfo?.participant;
try{const api=await axios.get("https://nekos.best/api/v2/poke",{timeout:30000});
await sock.sendMessage(jid,{video:{url:api.data.results[0].url},gifPlayback:true,
caption:target?`👉 @${sender.split("@")[0]} ne @${target.split("@")[0]} ko poke kiya`:`👉 @${sender.split("@")[0]} ne poke kiya`,
mentions:target?[sender,target]:[sender]},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:"❌ GIF nahi aa saki, dobara try karo"},{quoted:msg});}}};
