const axios=require("axios");
module.exports={name:"facebook",command:["facebook","fb","fbdl"],category:"downloader",desc:"Facebook video download",
async execute(sock,msg,args){const jid=msg.key.remoteJid;const url=args[0];
if(!url||!url.includes("facebook")&&!url.includes("fb.watch"))return sock.sendMessage(jid,{text:"❌ Facebook ka link do"},{quoted:msg});
try{await sock.sendMessage(jid,{text:"⬇️ Downloading..."},{quoted:msg});
const api=await axios.get("https://api.siputzx.my.id/api/d/facebook?url="+encodeURIComponent(url),{timeout:60000});
const d=api.data?.data;const dl=d?.hd||d?.sd||d?.url||d?.download;if(!dl)throw new Error("not found");
await sock.sendMessage(jid,{video:{url:dl},caption:"*HAIDER MD*"},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:"❌ Video download nahi ho saki"},{quoted:msg});}}};
