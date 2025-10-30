const http = require('http');

// Récupération du port depuis la ligne de commande
const port = process.argv[2] || 4000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`Serveur en écoute sur le port ${port}`);
});

server.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});
