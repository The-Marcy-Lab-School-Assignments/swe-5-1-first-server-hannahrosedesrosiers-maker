const http = require('node:http');

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url} ${new Date().toISOString()}`);

  const { pathname, searchParams } = new URL(req.url, 'http://localhost:8080');

  if (req.method === 'GET' && pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to my first Node server!');
    return;
  }

  if (req.method === 'GET' && pathname === '/api/joke') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      setup: 'Why did the server go to therapy?',
      punchline: 'It had too many unresolved requests.',
    }));
    return;
  }

  if (req.method === 'GET' && pathname === '/api/rollDie') {
    const quantity = parseInt(searchParams.get('quantity'));
    const rollCount = Number.isInteger(quantity) && quantity > 0 ? quantity : 1;
    const rolls = [];

    for (let i = 0; i < rollCount; i += 1) {
      rolls.push(Math.floor(Math.random() * 6) + 1);
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ rolls }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(8080, () => {
  console.log('Server listening on http://localhost:8080');
});
