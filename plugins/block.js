module.exports={name:"block",command:["block"],category:"owner",desc:"Block user",
async execute(sock,msg,args){const jid=msg.key.remoteJid;
if(!msg.key.fromMe)return sock.sendMessage(jid,{text:"❌ Only owner"},{quoted:msg});
let user=msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]||msg.message?.extendedTextMessage?.contextInfo?.participant;
if(!user&&args[0])user=args[0].replace(/[^0-9]/g,"")+"@s.whatsapp.net";
if(!user&&!jid.endsWith("@g.us"))user=jid;
if(!user)return sock.sendMessage(jid,{text:"❌ User ko mention karo ya number do"},{quoted:msg});
await sock.updateBlockStatus(user,"block");
await sock.sendMessage(jid,{text:`🚫 Blocked @${user.split("@")[0]}`,mentions:[user]},{quoted:msg});}};
