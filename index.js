const mineflayer = require('mineflayer');
const express = require('express');

const CONFIG = {
  host: 'henrrysmp.aternos.me',
  port: 41518,            // SỬA LẠI ĐÚNG 5 SỐ PORT HIỆN TẠI CỦA SERVER BẠN
  username: 'henrry_bot', // Tên bot trong game
  version: '1.21.11'       // SỬA LẠI ĐÚNG PHIÊN BẢN MINECRAFT CỦA SERVER
};

const app = express();
app.get('/', (req, res) => res.send('Bot Minecraft 24/7 dang hoat dong!'));
app.get('/health', (req, res) => res.status(200).send('OK'));
app.listen(process.env.PORT || 3000, () => console.log('Web san sang'));

function createBot() {
  const bot = mineflayer.createBot({
    host: CONFIG.host,
    port: CONFIG.port,
    username: CONFIG.username,
    version: CONFIG.version,
    auth: 'offline'
  });

  bot.on('spawn', () => console.log(`Da vao server: ${CONFIG.username}`));

  setInterval(() => {
    if (!bot.entity) return;
    bot.setControlState('jump', true);
    bot.look(bot.entity.yaw + 0.5, 0);
    setTimeout(() => bot.setControlState('jump', false), 500);
  }, 25000);

  bot.on('end', () => setTimeout(createBot, 15000));
  bot.on('error', (err) => console.log('Loi:', err.message));
}

createBot();
