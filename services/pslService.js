const fs = require('node:fs/promises');
const path = require('node:path');

const fallbackFile = path.join(__dirname, '..', 'data', 'mockData.json');

let state = {
  updatedAt: null,
  pointsTable: [],
  recentMatches: []
};

async function loadFallback() {
  const raw = await fs.readFile(fallbackFile, 'utf8');
  return JSON.parse(raw);
}

async function fetchRemoteData() {
  const apiUrl = process.env.PSL_API_URL;
  const apiKey = process.env.PSL_API_KEY;

  if (!apiUrl || !apiKey || apiUrl.includes('example.com')) {
    throw new Error('Remote PSL API is not configured yet.');
  }

  const response = await fetch(apiUrl, {
    headers: {
      Authorization: `Bearer ${apiKey}`
    }
  });

  if (!response.ok) {
    throw new Error(`PSL API request failed with status ${response.status}`);
  }

  const payload = await response.json();

  return {
    updatedAt: new Date().toISOString(),
    pointsTable: payload.pointsTable || [],
    recentMatches: payload.recentMatches || []
  };
}

async function refreshData() {
  try {
    state = await fetchRemoteData();
    return { source: 'remote', ...state };
  } catch (error) {
    const fallback = await loadFallback();
    state = {
      ...fallback,
      updatedAt: new Date().toISOString()
    };
    return { source: 'fallback', reason: error.message, ...state };
  }
}

function getData() {
  return state;
}

module.exports = {
  getData,
  refreshData
};
