const axios=require("axios");
module.exports={name:"ai",command:["ai","gpt","chatgpt"],category:"ai",desc:"AI chat",
async execute(sock,msg,args){const jid=msg.key.remoteJid;const q=args.join(" ");
if(!q)return sock.sendMessage(jid,{text:"❌ Example: *.ai Pakistan ka capital kya hai*"},{quoted:msg});
try{await sock.sendMessage(jid,{text:"🤖 Soch raha hoon..."},{quoted:msg});
const api=await axios.get("https://api.siputzx.my.id/api/ai/gpt3?prompt="+encodeURIComponent("You are HAIDER MD, a friendly WhatsApp bot. Reply in same language as user.")+"&content="+encodeURIComponent(q),{timeout:60000});
const ans=api.data?.data||api.data?.result;if(!ans)throw new Error("no answer");
await sock.sendMessage(jid,{text:`🤖 ${ans}\n\n*HAIDER MD*`},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:"❌ AI jawab nahi de saka, dobara try karo"},{quoted:msg});}}};
