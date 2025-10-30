const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  fs.readFile('message.txt', 'utf8', (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/html' });
      res.end('<h1>Erreur serveur</h1>');
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(`
        <html>
          <head><title>Mon serveur Node</title></head>
          <body>
            <h1>Bienvenue !</h1>
            <p>${data}</p>
            <footer>Cree par Mehdi Baya</footer>
          </body>
        </html>
      `);
    }
  });
});

server.listen(8080, () => console.log('Serveur HTML sur http://localhost:8080'));
