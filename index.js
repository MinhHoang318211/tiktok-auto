const express = require('express');
const cron = require('node-cron');
const axios = require('axios');
const app = express();

app.get('/', (req, res) => {
  res.send('SERVER ĐANG CHẠY ỔN ĐỊNH!');
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Cong dich vu da duoc mo thanh cong!');
});

const urls = [
  "https://goforward-production.up.railway.app/tiktok/auto",
  "https://kingtoolsub.com/tiktok/auto"
];

cron.schedule('*/10 * * * * *', async () => {
  try {
    const promises = urls.map(url => axios.get(url));
    await Promise.all(promises);
    console.log(`[${new Date().toLocaleTimeString()}] Da gui lenh auto cay xu TikTok thanh cong!`);
  } catch (error) {
    console.error(`[${new Date().toLocaleTimeString()}] Loi ket noi, he thong se tu thu lai sau...`);
  }
});
