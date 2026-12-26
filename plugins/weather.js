module.exports = {
    name: "weather",
    command: ["weather", "mausam"],
    category: "tools",
    desc: "Check weather of a city",
    async execute(sock, msg, args) {
        const jid = msg.key.remoteJid;
        const city = (args || []).join(" ");
        if (!city) {
            return sock.sendMessage(jid, { text: "❌ Enter a city name\nExample: .weather Lahore" }, { quoted: msg });
        }
        try {
            const res = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
            const data = await res.json();
            const cur = data.current_condition[0];
            const area = data.nearest_area[0];
            const text = `🌤️ *WEATHER*\n\n📍 City: ${area.areaName[0].value}, ${area.country[0].value}\n🌡️ Temperature: ${cur.temp_C}°C\n🤔 Feels Like: ${cur.FeelsLikeC}°C\n☁️ Condition: ${cur.weatherDesc[0].value}\n💧 Humidity: ${cur.humidity}%\n💨 Wind: ${cur.windspeedKmph} km/h`;
            await sock.sendMessage(jid, { text }, { quoted: msg });
        } catch {
            await sock.sendMessage(jid, { text: "❌ Could not find weather for this city" }, { quoted: msg });
        }
    }
};
