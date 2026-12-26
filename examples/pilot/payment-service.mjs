import {createServer} from 'node:http';
const drift = process.argv.includes('--drift');
const server = createServer((req, res) => {
  if (req.method !== 'POST' || req.url !== '/payments') {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, {'content-type': 'application/json'});
  res.end(JSON.stringify({authorised: drift ? 'true' : true}));
});
server.listen(8080, '127.0.0.1', () => console.log(`Payment reference listening on http://127.0.0.1:8080 (${drift ? 'drift' : 'aligned'})`));
