const axios=require("axios");
const{downloadMediaMessage}=require("@whiskeysockets/baileys");
module.exports={name:"tourl",command:["tourl","upload"],category:"converter",desc:"Photo to link",
async execute(sock,msg){const jid=msg.key.remoteJid;
const quoted=msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
const media=quoted||msg.message;
if(!media?.imageMessage&&!media?.videoMessage)return sock.sendMessage(jid,{text:"❌ Photo par reply kar ke *.tourl* likho"},{quoted:msg});
try{const buffer=await downloadMediaMessage({key:msg.key,message:media},"buffer",{});
const form=new FormData();
form.append("reqtype","fileupload");
form.append("fileToUpload",new Blob([buffer]),"haidermd.jpg");
const api=await axios.post("https://catbox.moe/user/api.php",form,{timeout:60000});
await sock.sendMessage(jid,{text:`🔗 *Link ban gaya:*\n${api.data}\n\n*HAIDER MD*`},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:"❌ Link nahi ban saka"},{quoted:msg});}}};
