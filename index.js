// index.js
require('dotenv').config();
const net = require('net');

const HOST = process.env.PROXY_HOST;  // f.eks. "proxy.example.com"
const PORT = Number(process.env.PROXY_PORT || 5403);

if (!HOST) {
  console.error("Mangler PROXY_HOST (sett i .env eller Railway Variables).");
  process.exit(1);
}

let sock = null;
let reconnectTimer = null;

function connect() {
  console.log(`Kobler til ${HOST}:${PORT} ...`);
  sock = net.createConnection({ host: HOST, port: PORT });

  sock.on('connect', () => {
    console.log(`Tilkoblet ${HOST}:${PORT}`);
  });

  sock.on('data', (chunk) => {
    console.log(`Mottok ${chunk.length} bytes`);
  });

  sock.on('error', (err) => {
    console.error('Socket error:', err.message);
  });

  sock.on('close', () => {
    console.log('Forbindelse lukket. Prøver på nytt om 2 sek...');
    cleanup();
    reconnectTimer = setTimeout(connect, 2000);
  });
}

function cleanup() {
  if (sock) {
    sock.removeAllListeners();
    sock.destroy();
    sock = null;
  }
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
}

process.on('SIGINT', () => {
  console.log('Avslutter...');
  cleanup();
  process.exit(0);
});

connect();
