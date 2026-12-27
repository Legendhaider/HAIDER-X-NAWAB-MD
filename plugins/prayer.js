const axios=require("axios");
module.exports={name:"prayer",command:["prayer","namaz","azan"],category:"info",desc:"Namaz ke time",
async execute(sock,msg,args){const jid=msg.key.remoteJid;
const city=args.join(" ")||"Lahore";
try{const api=await axios.get("https://api.aladhan.com/v1/timingsByCity?city="+encodeURIComponent(city)+"&country=Pakistan&method=1",{timeout:30000});
const t=api.data?.data?.timings;if(!t)throw new Error("not found");
await sock.sendMessage(jid,{text:`🕌 *NAMAZ TIME - ${city.toUpperCase()}*\n\n🌅 Fajr: ${t.Fajr}\n☀️ Dhuhr: ${t.Dhuhr}\n🌤️ Asr: ${t.Asr}\n🌇 Maghrib: ${t.Maghrib}\n🌙 Isha: ${t.Isha}\n\n*HAIDER MD*`},{quoted:msg});
}catch(e){await sock.sendMessage(jid,{text:"❌ Sheher ka naam sahi likho: *.prayer Lahore*"},{quoted:msg});}}};
