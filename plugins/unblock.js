module.exports={name:"unblock",command:["unblock"],category:"owner",desc:"Unblock user",
async execute(sock,msg,args){const jid=msg.key.remoteJid;
if(!msg.key.fromMe)return sock.sendMessage(jid,{text:"❌ Only owner"},{quoted:msg});
let user=msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0];
if(!user&&args[0])user=args[0].replace(/[^0-9]/g,"")+"@s.whatsapp.net";
if(!user)return sock.sendMessage(jid,{text:"❌ Number do: *.unblock 923xxxxxxxxx*"},{quoted:msg});
await sock.updateBlockStatus(user,"unblock");
await sock.sendMessage(jid,{text:`✅ Unblocked @${user.split("@")[0]}`,mentions:[user]},{quoted:msg});}};
