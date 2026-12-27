module.exports={name:"autoreact",command:["autoreact"],category:"owner",desc:"Auto react on/off",
async execute(sock,msg,args){const jid=msg.key.remoteJid;
if(!msg.key.fromMe)return sock.sendMessage(jid,{text:"❌ Only owner"},{quoted:msg});
const mode=(args?.[0]||"").toLowerCase();
if(mode==="on"){global.autoreact=true;await sock.sendMessage(jid,{text:"✅ Autoreact ON"},{quoted:msg});}
else if(mode==="off"){global.autoreact=false;await sock.sendMessage(jid,{text:"❌ Autoreact OFF"},{quoted:msg});}
else await sock.sendMessage(jid,{text:`💐 *AUTOREACT*\nStatus: ${global.autoreact?"ON ✅":"OFF ❌"}\nUse: .autoreact on/off`},{quoted:msg});}};
