import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {once} from 'node:events';

test('downloaded pilot distinguishes interface drift from declined payment', async t => {
  let payload = {authorised: true};
  let status = 200;
  const server = createServer((req, res) => {
    assert.equal(req.method, 'POST');
    assert.equal(req.url, '/payments');
    res.writeHead(status, {'content-type': 'application/json'});
    res.end(JSON.stringify(payload));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    for (const scenario of [
      {name:'authorised',body:{authorised:true},status:200,code:0,message:/PASS: authorised payment/},
      {name:'type drift',body:{authorised:'true'},status:200,code:1,message:/Contract drift/},
      {name:'declined',body:{authorised:false},status:200,code:1,message:/Workflow stopped: payment was declined/},
      {name:'missing field',body:{},status:200,code:1,message:/Contract drift/},
      {name:'unexpected status',body:{},status:503,code:1,message:/Expected status 200; received 503/},
    ]) {
      await t.test(scenario.name, async () => {
        payload = scenario.body;
        status = scenario.status;
        const child = spawn(process.execPath, ['dist/examples/verify-payment.mjs', `http://127.0.0.1:${server.address().port}`]);
        let output = '';
        child.stdout.on('data', data => output += data);
        child.stderr.on('data', data => output += data);
        const [code] = await once(child, 'exit');
        assert.equal(code, scenario.code, output);
        assert.match(output, scenario.message);
        if (scenario.name === 'declined') assert.match(output, /PASS: observed response/);
      });
    }
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});
