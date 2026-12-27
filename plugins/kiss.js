const axios=require("axios");
module.exports={name:"kiss",command:["kiss"],category:"fun",desc:"Anime kiss GIF",
async execute(sock,msg,args){const jid=msg.key.remoteJid;
const sender=msg.key.participant||msg.key.remoteJid;
let target=msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]
||msg.message?.extendedTextMessage?.contextInfo?.participant;
try{
const api=await axios.get("https://nekos.best/api/v2/kiss",{timeout:30000});
const gif=api.data?.results?.[0]?.url;
if(!gif)throw new Error("gif not found");
const caption=target
?`💋 @${sender.split("@")[0]} ne @${target.split("@")[0]} ko kiss kiya 🫶`
:`💋 @${sender.split("@")[0]} ne kiss bheja 🫶`;
await sock.sendMessage(jid,{
video:{url:gif},
gifPlayback:true,
caption:caption,
mentions:target?[sender,target]:[sender]
},{quoted:msg});
}catch(e){
await sock.sendMessage(jid,{text:"❌ GIF nahi aa saki, dobara try karo"},{quoted:msg});
}}};
