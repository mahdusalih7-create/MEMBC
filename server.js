// استدعاء المكتبات
const express = require('express');
const fs = require('fs');
const { Client, GatewayIntentBits } = require('discord.js');

const app = express();
app.use(express.json());

// ملف تخزين عداد المستخدمين
const DATA_FILE = './userCount.json';
let userCount = 0;
if (fs.existsSync(DATA_FILE)) {
    userCount = JSON.parse(fs.readFileSync(DATA_FILE)).count || 0;
}

// قراءة متغير التوكن من البيئة
const BOT_TOKEN = process.env.BOT_TOKEN; // ضع توكن البوت في متغير البيئة

// إنشاء بوت Discord
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });
client.login(BOT_TOKEN);

// استقبال إشعار من Roblox عند تشغيل السكربت
app.post('/addUser', (req, res) => {
    userCount += 1; // زيادة العدد
    fs.writeFileSync(DATA_FILE, JSON.stringify({ count: userCount })); // حفظ العدد في الملف
    res.send({ success: true, count: userCount }); // إرسال تأكيد للروبلكس
});

// أمر .MC في أي قناة Discord
client.on('messageCreate', message => {
    if (message.content === ".MC") {
        message.channel.send(`عدد المستخدمين الذين شغلوا السكربت: ${userCount}`);
    }
});

// تشغيل السيرفر
app.listen(3000, () => console.log('API Running on port 3000'));
