const axios=require("axios");
module.exports={name:"dance",command:["dance"],category:"fun",desc:"Anime dance GIF",
async execute(sock,msg){const jid=msg.key.remoteJid;
const sender=msg.key.participant||jid;
try{const api=await axios.get("https://nekos.best/api/v2/dance",{timeout:30000});
await sock.sendMessage(jid,{video:{url:api.data.results[0].url},gifPlayback:true,
caption:`💃 @${sender.split("@")[0]} dance kar raha hai 🕺`,
mentions:[sender]},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:"❌ GIF nahi aa saki, dobara try karo"},{quoted:msg});}}};
