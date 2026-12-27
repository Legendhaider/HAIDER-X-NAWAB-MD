const axios=require("axios");
module.exports={name:"wiki",command:["wiki","wikipedia"],category:"search",desc:"Wikipedia search",
async execute(sock,msg,args){const jid=msg.key.remoteJid;const q=args.join(" ");
if(!q)return sock.sendMessage(jid,{text:"❌ Example: *.wiki Pakistan*"},{quoted:msg});
try{const api=await axios.get("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(q),{timeout:30000});
const d=api.data;if(!d.extract)throw new Error("not found");
const text=`📚 *${d.title}*\n\n${d.extract.slice(0,3000)}\n\n*HAIDER MD*`;
if(d.thumbnail?.source)await sock.sendMessage(jid,{image:{url:d.thumbnail.source},caption:text},{quoted:msg});
else await sock.sendMessage(jid,{text:text},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:"❌ Maloomat nahi mili, English me naam likho"},{quoted:msg});}}};
