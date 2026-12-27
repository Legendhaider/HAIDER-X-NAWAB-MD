const{downloadMediaMessage}=require("@whiskeysockets/baileys");
module.exports={name:"toimg",command:["toimg","toimage"],category:"converter",desc:"Sticker to photo",
async execute(sock,msg){const jid=msg.key.remoteJid;
const quoted=msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if(!quoted?.stickerMessage)return sock.sendMessage(jid,{text:"❌ Sticker par reply kar ke *.toimg* likho"},{quoted:msg});
try{const buffer=await downloadMediaMessage({key:msg.key,message:quoted},"buffer",{});
await sock.sendMessage(jid,{image:buffer,caption:"*HAIDER MD*"},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:"❌ Photo nahi ban saki"},{quoted:msg});}}};
