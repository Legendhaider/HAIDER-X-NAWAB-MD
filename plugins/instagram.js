const axios=require("axios");
module.exports={name:"instagram",command:["instagram","ig","igdl"],category:"downloader",desc:"Instagram download",
async execute(sock,msg,args){const jid=msg.key.remoteJid;const url=args[0];
if(!url||!url.includes("instagram.com"))return sock.sendMessage(jid,{text:"❌ Instagram ka link do"},{quoted:msg});
try{await sock.sendMessage(jid,{text:"⬇️ Downloading..."},{quoted:msg});
const api=await axios.get("https://api.siputzx.my.id/api/d/igdl?url="+encodeURIComponent(url),{timeout:60000});
const data=api.data?.data;if(!data||!data.length)throw new Error("not found");
for(const item of data.slice(0,5)){const link=item.url||item.download||item;
if(String(link).includes(".mp4"))await sock.sendMessage(jid,{video:{url:link},caption:"*HAIDER MD*"},{quoted:msg});
else await sock.sendMessage(jid,{image:{url:link},caption:"*HAIDER MD*"},{quoted:msg});}
}catch(e){await sock.sendMessage(jid,{text:"❌ Download nahi ho saka, link public hona chahiye"},{quoted:msg});}}};
