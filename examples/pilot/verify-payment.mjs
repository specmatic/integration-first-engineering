// An illustrative check of one response and one business outcome.
// This is not an OpenAPI validator or an Arazzo execution engine.
const target = new URL(process.argv[2] || 'http://127.0.0.1:8080');
try {
  const response = await fetch(new URL('/payments', target), {method: 'POST', signal: AbortSignal.timeout(5000)});
  if (response.status !== 200) throw new Error(`Expected status 200; received ${response.status}`);
  if (!response.headers.get('content-type')?.includes('application/json')) throw new Error('Expected JSON response');
  const body = await response.json();
  if (typeof body.authorised !== 'boolean') throw new Error(`Contract drift: authorised must be boolean; received ${typeof body.authorised}`);
  console.log('PASS: observed response matches the pilot status, media type and field checks.');
  if (body.authorised !== true) throw new Error('Workflow stopped: payment was declined. A valid boolean does not establish authorisation.');
  console.log('PASS: authorised payment permits checkout to continue. Other checkout services were not executed.');
} catch (error) {
  console.error(`FAIL: ${error.message}`);
  process.exitCode = 1;
}
