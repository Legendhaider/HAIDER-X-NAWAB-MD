module.exports={name:"broadcast",command:["broadcast","bc"],category:"owner",desc:"Sab groups me message",
async execute(sock,msg,args){const jid=msg.key.remoteJid;
if(!msg.key.fromMe)return sock.sendMessage(jid,{text:"❌ Only owner"},{quoted:msg});
const text=args.join(" ");
if(!text)return sock.sendMessage(jid,{text:"❌ Example: *.broadcast Assalamualaikum*"},{quoted:msg});
const groups=Object.keys(await sock.groupFetchAllParticipating());
await sock.sendMessage(jid,{text:`📢 ${groups.length} groups me bhej raha hoon...`},{quoted:msg});
for(const g of groups){await sock.sendMessage(g,{text:`📢 *BROADCAST*\n\n${text}\n\n*HAIDER MD*`}).catch(()=>{});
await new Promise(r=>setTimeout(r,1500));}
await sock.sendMessage(jid,{text:"✅ Broadcast complete"},{quoted:msg});}};
