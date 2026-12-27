module.exports={name:"alive",command:["alive","bot"],category:"main",desc:"Bot online check",
async execute(sock,msg){const jid=msg.key.remoteJid;
const text=`╭━━━〔 *HAIDER MD* 〕━━━╮\n┃ ✅ Bot is Online\n┃ 👤 Owner: Haider\n┃ ⚡ Speed: Fast\n┃ 📌 Prefix: .\n╰━━━━━━━━━━━━━━╯\n\nType *.menu* for commands`;
try{const pp=await sock.profilePictureUrl(sock.user.id,"image");
await sock.sendMessage(jid,{image:{url:pp},caption:text},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:text},{quoted:msg});}}};
