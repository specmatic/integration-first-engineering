import {readFile} from 'node:fs/promises';
// Logo CSS and IDs are namespaced to keep the supplied vector assets independent.
async function logo(name, prefix, viewBox){
  let svg=await readFile(new URL(`./assets/logos/${name}.svg`,import.meta.url),'utf8');
  svg=svg.slice(svg.indexOf('<svg'));
  const open=svg.match(/^<svg[^>]*>/)[0];
  const vb=viewBox||open.match(/viewBox="([^"]+)"/)[1];
  let body=svg.slice(open.length,svg.lastIndexOf('</svg>')).replace(/<!--[^]*?-->/g,'');
  const classes=[...new Set([...body.matchAll(/class="([^"]+)"/g)].flatMap(m=>m[1].split(/\s+/)))];
  for(const cls of classes){body=body.replaceAll(`.${cls}{`,`.${prefix}-${cls}{`).replaceAll(`.${cls} {`,`.${prefix}-${cls} {`);}
  body=body.replace(/class="([^"]+)"/g,(_,c)=>`class="${c.split(/\s+/).map(x=>prefix+'-'+x).join(' ')}"`);
  const ids=[...body.matchAll(/id="([^"]+)"/g)].map(m=>m[1]);
  for(const id of ids)body=body.replaceAll(`id="${id}"`,`id="${prefix}-${id}"`).replaceAll(`#${id}`,`#${prefix}-${id}`);
  if(name==='kafka')body=body.replaceAll('<path ','<path fill="var(--diagram-ink)" ');
  if(name==='graphql')body=body.replaceAll('<path ','<path fill="#e10098" ');
  return {vb,body};
}
const marks={
  openapi:await logo('openapi','oas','39 120 116 116'),
  grpc:await logo('grpc-symbol','grpc','0 103 110 54'),
  graphql:await logo('graphql','gql'),
  asyncapi:await logo('asyncapi','async'),
  arazzo:await logo('arazzo','arazzo','0 0 174 174'),
  kafka:await logo('kafka','kafka')
};
const icon=(name,x,y,w,h=w)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${marks[name].vb}" aria-hidden="true">${marks[name].body}</svg>`;
export const diagramThemes={light:{bg:'#f4f8f0',surface:'#ffffff',ink:'#172e27',muted:'#52665a',line:'#688b70',accent:'#28623f',grid:'#d5dfd0'},dark:{bg:'#12251d',surface:'#193326',ink:'#f2f6ef',muted:'#b5c6b7',line:'#86b99a',accent:'#add5a6',grid:'#314d3a'}};
export function architectureSvg({theme,inline=false}={}){
const palette=diagramThemes[theme||'light'];
const vars=p=>Object.entries(p).map(([k,v])=>`--diagram-${k}:${v}`).join(';');
const themeStyle=theme?'':`@media(prefers-color-scheme:dark){.architecture-art{${vars(diagramThemes.dark)}}}${inline?'body.dark .architecture-art{'+vars(diagramThemes.dark)+'}body:not(.dark) .architecture-art{'+vars(diagramThemes.light)+'}':''}`;
const nodes=[['Location','gRPC','grpc',32,100],['Products','GraphQL','graphql',678,100],['Warehouse','OpenAPI','openapi',32,500],['Order messaging','AsyncAPI · Kafka','asyncapi',355,500],['Dispatch','OpenAPI','openapi',678,500]];
return `<svg xmlns="http://www.w3.org/2000/svg" class="architecture-art" viewBox="0 0 1000 680" role="img" aria-labelledby="architecture-title architecture-description" style="${theme?vars(palette):''}"><title id="architecture-title">PlaceOrder: five interfaces, shared executable scenarios.</title><desc id="architecture-description">Location uses gRPC, Products uses GraphQL, Order messaging uses AsyncAPI through Kafka, and Warehouse and Dispatch use OpenAPI. A central Arazzo workflow describes the normal order scenario and the no-products early exit. This is a conceptual illustration, not live execution or a claim of universal protocol support.</desc><style>.architecture-art{${vars(palette)};font-family:Arial,sans-serif}.architecture-art .art-bg{fill:var(--diagram-bg)}.architecture-art .service-box,.architecture-art .workflow-hub{fill:var(--diagram-surface);stroke:var(--diagram-line);stroke-width:1.5}.architecture-art .art-connector{fill:none;stroke:var(--diagram-accent);stroke-width:2.5}.architecture-art .art-title{fill:var(--diagram-ink);font-size:30px;font-weight:600}.architecture-art .art-label{fill:var(--diagram-ink);font-size:22px}.architecture-art .art-description{fill:var(--diagram-muted);font-size:19px}.architecture-art .art-heading{fill:var(--diagram-ink);font-size:22px}.architecture-art .art-secondary{fill:var(--diagram-muted);font-size:14px}${themeStyle}</style><rect width="1000" height="680" class="art-bg"/><text x="32" y="45" class="art-heading">Executable Architecture</text><text x="968" y="45" class="art-secondary" text-anchor="end">PLACEORDER · SIMULATION</text><path class="art-connector" d="M322 160H400V280 M678 160H600V280 M177 500V450H400V410 M500 500V410 M823 500V450H600V410"/>
${nodes.map(([name,protocol,mark,x,y])=>`<rect x="${x}" y="${y}" width="290" height="120" rx="12" class="service-box"/><text x="${x+20}" y="${y+40}" class="art-title" ${name==='Order messaging'?'style="font-size:27px"':''}>${name}</text>${icon(mark,x+20,y+64,32)}<text x="${x+64}" y="${y+88}" class="art-label">${protocol}</text>`).join('')}
<rect x="330" y="280" width="340" height="130" rx="15" class="workflow-hub"/>${icon('arazzo',352,302,65)}<text x="440" y="340" fill="var(--diagram-ink)" font-size="48" font-weight="600">Arazzo</text><text x="500" y="380" class="art-description" text-anchor="middle">Shared business scenarios</text>${icon('kafka',475,446,24,32)}<text x="32" y="658" class="art-description">5 interface contracts · 1 workflow · 2 scenarios</text><text x="968" y="658" class="art-description" text-anchor="end">Before implementation.</text></svg>`;
}
