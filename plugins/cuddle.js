const axios=require("axios");
module.exports={name:"cuddle",command:["cuddle"],category:"fun",desc:"Anime cuddle GIF",
async execute(sock,msg){const jid=msg.key.remoteJid;
const sender=msg.key.participant||jid;
const target=msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]||msg.message?.extendedTextMessage?.contextInfo?.participant;
try{const api=await axios.get("https://nekos.best/api/v2/cuddle",{timeout:30000});
await sock.sendMessage(jid,{video:{url:api.data.results[0].url},gifPlayback:true,
caption:target?`🥰 @${sender.split("@")[0]} @${target.split("@")[0]} se lipat gaya`:`🥰 @${sender.split("@")[0]} lipat gaya`,
mentions:target?[sender,target]:[sender]},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:"❌ GIF nahi aa saki, dobara try karo"},{quoted:msg});}}};
