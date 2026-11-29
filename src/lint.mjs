import {readFile} from 'node:fs/promises';
for(const f of ['src/app.js','src/build.mjs','src/content.mjs','src/style.css']){const s=await readFile(f,'utf8');if(s.includes('\t')||s.split('\n').some(l=>/ +$/.test(l)))throw Error(`Whitespace issue: ${f}`);}console.log('Source whitespace checks passed.');
