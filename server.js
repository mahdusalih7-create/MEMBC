const express = require('express');
const fs = require('fs');
const { Client, GatewayIntentBits } = require('discord.js');

const app = express();
app.use(express.json());

const DATA_FILE = './userCount.json';
let userCount = 0;
if (fs.existsSync(DATA_FILE)) {
    userCount = JSON.parse(fs.readFileSync(DATA_FILE)).count || 0;
}

// بوت Discord
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });
const DISCORD_CHANNEL_ID = 'ضع هنا Channel ID';
const BOT_TOKEN = 'ضع هنا توكن البوت';
client.login(BOT_TOKEN);

// استقبال إشعار من Roblox
app.post('/addUser', (req, res) => {
    userCount += 1;
    fs.writeFileSync(DATA_FILE, JSON.stringify({ count: userCount }));
    res.send({ success: true, count: userCount });
});

// أمر .MC في Discord
client.on('messageCreate', message => {
    if (message.content === ".MC") {
        message.channel.send(`عدد المستخدمين الذين شغلوا السكربت: ${userCount}`);
    }
});

app.listen(3000, () => console.log('API Running on port 3000'));
