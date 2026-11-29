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
return `<svg xmlns="http://www.w3.org/2000/svg" class="architecture-art" viewBox="0 0 1000 680" role="img" aria-labelledby="architecture-title architecture-description" style="${theme?vars(palette):''}"><title id="architecture-title">Different interfaces. Shared integration intent.</title><desc id="architecture-description">Order Service uses OpenAPI, Inventory Service uses gRPC, Payment Service uses GraphQL, and Shipping Service uses AsyncAPI through Kafka. The specification badges connect to a central Arazzo hub representing shared workflow intent. This is an illustrative architecture, not a live execution or a claim that Arazzo natively executes every protocol.</desc><style>.architecture-art{${vars(palette)};font-family:Arial,sans-serif}.architecture-art .art-bg{fill:var(--diagram-bg)}.architecture-art .service-box,.architecture-art .boundary-badge,.architecture-art .workflow-hub,.architecture-art .topic-pipe{fill:var(--diagram-surface);stroke:var(--diagram-line);stroke-width:1.5}.architecture-art .art-connector{fill:none;stroke:var(--diagram-accent);stroke-width:2.5;stroke-linejoin:round}.architecture-art .art-title{fill:var(--diagram-ink);font-size:34px;font-weight:600}.architecture-art .art-label{fill:var(--diagram-ink);font-size:22px}.architecture-art .art-description{fill:var(--diagram-muted);font-size:19px}.architecture-art .art-heading{fill:var(--diagram-ink);font-size:19px;letter-spacing:2px}.architecture-art .art-secondary{fill:var(--diagram-muted);font-size:12px;letter-spacing:1.4px}.architecture-art .art-dot{fill:var(--diagram-grid)}${themeStyle}</style><defs><pattern id="architecture-dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" class="art-dot"/></pattern></defs><rect width="1000" height="680" class="art-bg"/><rect width="1000" height="680" fill="url(#architecture-dots)"/><text x="32" y="45" class="art-heading" style="letter-spacing:0">Executable Architecture</text><text x="500" y="44" class="art-secondary" text-anchor="middle" style="fill:var(--diagram-accent)">✓ Intent verified</text><text x="968" y="44" class="art-secondary" text-anchor="end">SIMULATION</text>
<path class="art-connector" d="M420 190H450V280 M580 190H550V280 M420 530H450V410 M550 410V480H490V530H502 M638 530H660"/>
<rect x="32" y="104" width="300" height="150" rx="12" class="service-box"/><text x="56" y="143" class="art-title">Order</text><text x="56" y="180" class="art-title">Service</text><text x="56" y="231" class="art-description">Create &amp; confirm orders</text>
<rect x="668" y="104" width="300" height="150" rx="12" class="service-box"/><text x="748" y="143" class="art-title">Inventory</text><text x="748" y="180" class="art-title">Service</text><text x="748" y="231" class="art-description">Reserve stock</text>
<rect x="32" y="466" width="300" height="150" rx="12" class="service-box"/><text x="56" y="505" class="art-title">Payment</text><text x="56" y="542" class="art-title">Service</text><text x="56" y="593" class="art-description">Authorise payment</text>
<rect x="668" y="466" width="300" height="150" rx="12" class="service-box"/><text x="830" y="505" class="art-title" style="font-size:30px">Shipping</text><text x="830" y="542" class="art-title" style="font-size:30px">Service</text><text x="720" y="593" class="art-description">Schedule fulfilment</text>
<rect x="270" y="163" width="150" height="54" rx="10" class="boundary-badge"/>${icon('openapi',280,172,36)}<text x="322" y="198" class="art-label">OpenAPI</text>
<rect x="580" y="163" width="150" height="54" rx="10" class="boundary-badge"/>${icon('grpc',590,174,42,30)}<text x="638" y="198" class="art-label">gRPC</text>
<rect x="270" y="503" width="150" height="54" rx="10" class="boundary-badge"/>${icon('graphql',280,513,34)}<text x="322" y="538" class="art-label">GraphQL</text>
<rect x="660" y="503" width="160" height="54" rx="10" class="boundary-badge"/>${icon('asyncapi',670,513,34)}<text x="714" y="538" class="art-label">AsyncAPI</text>
<rect x="330" y="280" width="340" height="130" rx="15" class="workflow-hub"/>${icon('arazzo',365,304,68)}<text x="446" y="352" fill="var(--diagram-ink)" font-size="52" font-weight="600">Arazzo</text><text x="500" y="386" class="art-description" text-anchor="middle">Shared workflow intent</text>
<path d="M510 509H630C644 509 644 551 630 551H510C496 551 496 509 510 509Z" class="topic-pipe"/><ellipse cx="510" cy="530" rx="8" ry="21" class="topic-pipe"/><ellipse cx="630" cy="530" rx="8" ry="21" fill="none" stroke="var(--diagram-line)" stroke-width="1.5"/>${icon('kafka',528,516,22,28)}<text x="558" y="538" fill="var(--diagram-ink)" font-size="18">Kafka</text>
<text x="32" y="658" fill="var(--diagram-muted)" font-size="17">4 contracts · 1 shared workflow</text><text x="968" y="658" fill="var(--diagram-muted)" font-size="17" text-anchor="end">Before a line of implementation.</text></svg>`;
}
