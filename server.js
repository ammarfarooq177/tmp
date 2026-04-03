require('dotenv').config();

const express = require('express');
const path = require('node:path');
const cron = require('node-cron');
const { getData, refreshData } = require('./services/pslService');

const app = express();
const port = Number(process.env.PORT || 3000);
const refreshCron = process.env.REFRESH_CRON || '0 */3 * * *';

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/psl', (_req, res) => {
  res.json(getData());
});

app.post('/api/refresh', async (_req, res) => {
  const result = await refreshData();
  res.json(result);
});

cron.schedule(refreshCron, async () => {
  const result = await refreshData();
  console.log(`[refresh] ${new Date().toISOString()} source=${result.source}`);
});

(async () => {
  const startupResult = await refreshData();
  console.log(`Startup refresh complete (source=${startupResult.source}).`);

  app.listen(port, () => {
    console.log(`PSL dashboard running at http://localhost:${port}`);
  });
})();
