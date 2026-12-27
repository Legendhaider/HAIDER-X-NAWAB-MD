module.exports={name:"antidelete",command:["antidelete"],category:"owner",desc:"Delete message wapas dikhana",
async execute(sock,msg,args){const jid=msg.key.remoteJid;
if(!msg.key.fromMe)return sock.sendMessage(jid,{text:"❌ Only owner"},{quoted:msg});
const mode=(args?.[0]||"").toLowerCase();
if(mode==="on"){global.antidelete=true;await sock.sendMessage(jid,{text:"✅ Antidelete ON"},{quoted:msg});}
else if(mode==="off"){global.antidelete=false;await sock.sendMessage(jid,{text:"❌ Antidelete OFF"},{quoted:msg});}
else await sock.sendMessage(jid,{text:`🗑️ *ANTIDELETE*\nStatus: ${global.antidelete?"ON ✅":"OFF ❌"}\nUse: .antidelete on/off`},{quoted:msg});}};
