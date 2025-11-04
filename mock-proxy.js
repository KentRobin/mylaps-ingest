// mock-proxy.js
const net = require('net');

const PORT = 9000; // lokal port vi lytter på
const server = net.createServer((socket) => {
  console.log('Klient koblet til');
  const timer = setInterval(() => {
    const buf = Buffer.from([0x8E, 0x02, 0x00, 0x8F]); // noen få bytes (SOR..EOR)
    socket.write(buf);
  }, 2000);

  socket.on('close', () => {
    console.log('Klient koblet fra');
    clearInterval(timer);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Mock-proxy lytter på 127.0.0.1:${PORT}`);
});
