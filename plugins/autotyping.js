module.exports={name:"autotyping",command:["autotyping"],category:"owner",desc:"Auto typing on/off",
async execute(sock,msg,args){const jid=msg.key.remoteJid;
if(!msg.key.fromMe)return sock.sendMessage(jid,{text:"❌ Only owner"},{quoted:msg});
const mode=(args?.[0]||"").toLowerCase();
if(mode==="on"){global.autotyping=true;await sock.sendMessage(jid,{text:"✅ Autotyping ON"},{quoted:msg});}
else if(mode==="off"){global.autotyping=false;await sock.sendMessage(jid,{text:"❌ Autotyping OFF"},{quoted:msg});}
else await sock.sendMessage(jid,{text:`⌨️ *AUTOTYPING*\nStatus: ${global.autotyping?"ON ✅":"OFF ❌"}\nUse: .autotyping on/off`},{quoted:msg});}};
