const axios=require("axios");
module.exports={name:"lyrics",command:["lyrics","lirik"],category:"search",desc:"Song lyrics",
async execute(sock,msg,args){const jid=msg.key.remoteJid;const q=args.join(" ");
if(!q)return sock.sendMessage(jid,{text:"❌ Example: *.lyrics dil diyan gallan*"},{quoted:msg});
try{const api=await axios.get("https://api.siputzx.my.id/api/s/lyrics?query="+encodeURIComponent(q),{timeout:30000});
const d=api.data?.data;const text=d?.lyrics||d?.result;if(!text)throw new Error("not found");
await sock.sendMessage(jid,{text:`🎵 *${d.title||q}*\n${d.artist?"👤 "+d.artist+"\n":""}\n${text.slice(0,3500)}\n\n*HAIDER MD*`},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:"❌ Lyrics nahi mile"},{quoted:msg});}}};
