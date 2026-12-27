const{Sticker,StickerTypes}=require("wa-sticker-formatter");
const{downloadMediaMessage}=require("@whiskeysockets/baileys");
module.exports={name:"take",command:["take","steal"],category:"converter",desc:"Sticker par apna naam",
async execute(sock,msg){const jid=msg.key.remoteJid;
const quoted=msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
if(!quoted?.stickerMessage)return sock.sendMessage(jid,{text:"❌ Sticker par reply kar ke *.take* likho"},{quoted:msg});
try{const buffer=await downloadMediaMessage({key:msg.key,message:quoted},"buffer",{});
const sticker=new Sticker(buffer,{pack:"HAIDER MD",author:"HAIDER MD",type:StickerTypes.FULL,quality:70});
await sock.sendMessage(jid,{sticker:await sticker.toBuffer()},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:"❌ Sticker nahi ban saka"},{quoted:msg});}}};
