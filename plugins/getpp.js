module.exports = {
    name: "getpp",
    command: ["getpp", "pp", "profile"],
    category: "tools",
    desc: "Get profile picture",
    async execute(sock, msg) {
        const jid = msg.key.remoteJid;
        const ctx = msg.message?.extendedTextMessage?.contextInfo;
        const target = ctx?.mentionedJid?.[0] || ctx?.participant || msg.key.participant || jid;
        try {
            const url = await sock.profilePictureUrl(target, "image");
            await sock.sendMessage(jid, {
                image: { url },
                caption: `🖼️ Profile picture of @${target.split("@")[0]}`,
                mentions: [target]
            }, { quoted: msg });
        } catch {
            await sock.sendMessage(jid, { text: "❌ No profile picture found, or it is hidden by privacy settings" }, { quoted: msg });
        }
    }
};
