module.exports={name:"imagine",command:["imagine","img","aiimage"],category:"ai",desc:"AI image banana",
async execute(sock,msg,args){const jid=msg.key.remoteJid;const q=args.join(" ");
if(!q)return sock.sendMessage(jid,{text:"❌ Example: *.imagine a lion in jungle*"},{quoted:msg});
try{await sock.sendMessage(jid,{text:"🎨 Photo ban rahi hai..."},{quoted:msg});
const url="https://image.pollinations.ai/prompt/"+encodeURIComponent(q)+"?width=1024&height=1024&nologo=true";
await sock.sendMessage(jid,{image:{url:url},caption:`🎨 *${q}*\n\n*HAIDER MD*`},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:"❌ Photo nahi ban saki"},{quoted:msg});}}};
