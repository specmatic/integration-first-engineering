import {interfaces,executePlaceOrder} from './simulation.mjs';
const stages=[
  ['1. Describe the business scenarios','PlaceOrder connects location lookup, product selection, asynchronous order creation, inventory reservation and dispatch. Contracts define the interfaces; the workflow describes the normal order scenario and the no-products scenario, including their expected business outcomes.'],
  ['2. Make the proposed system runnable','Start all five contract-backed mocks from the workflow’s referenced interfaces. No service implementation exists. In the source project, Specmatic starts the mocks with one command.'],
  ['3. Execute the specified collaboration','Follow values across gRPC, GraphQL, Kafka and REST. Match the asynchronous reply by request ID, carry its order ID downstream, and check the dispatch outcome.'],
  ['4. Exercise a different business path','When the product query returns an empty list, end successfully. No order request, inventory reservation or dispatch should follow. This branch is part of the architecture.'],
  ['5. Implement against the executable design','Teams build their services independently against the agreed contracts. Here, service implementations replace all five mocks. Rerun the same PlaceOrder scenario to see whether the implementations still produce the expected outcome.']
];
let stage=2,runToken=0;
const demo=document.querySelector('.demo');
const usesImplementations=()=>stage===4;
function render(){
  if(!demo)return;
  runToken++;
  const [title,description]=stages[stage];
  document.querySelector('#stage-title').textContent=title;
  document.querySelector('#stage-description').textContent=description;
  document.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.stage===stage)));
  document.querySelectorAll('[data-service]').forEach(service=>{
    service.classList.remove('active','failed');
    service.classList.toggle('implemented',usesImplementations());
    service.querySelector('.service-state').textContent=stage===0?'CONTRACT DEFINED':usesImplementations()?'IMPLEMENTATION':'MOCK';
  });
  const run=document.querySelector('#run-workflow');
  run.disabled=false;
  run.textContent=stage===0?'Explore the mocks':stage===1?'Explore execution':stage===3?'Run no-products path':usesImplementations()?'Rerun with implementations':'Run PlaceOrder';
  document.querySelector('#workflow-log').replaceChildren();
  document.querySelector('#verification').textContent=stage===0?'5 interface contracts · 1 business workflow':stage===1?'All interfaces mocked · no implementations':usesImplementations()?'All five mocks replaced · simulated implementations ready':'Ready to exercise the specified path';
}
function addTrace(step){
  const li=document.createElement('li');
  li.classList.toggle('failed',!step.pass);
  const title=document.createElement('strong');title.textContent=`${step.pass?'✓':'✕'} ${step.action}`;
  const protocol=document.createElement('span');protocol.className='trace-protocol';protocol.textContent=interfaces[step.service][1]+(usesImplementations()?' · Simulated implementation':' · Mock');
  const request=document.createElement('code');request.textContent='Input: '+JSON.stringify(step.request);
  const response=document.createElement('code');response.textContent='Output: '+JSON.stringify(step.response);
  li.append(title,protocol,request,response);
  document.querySelector('#workflow-log').append(li);
}
if(demo){
  document.querySelectorAll('[data-stage]').forEach(b=>b.addEventListener('click',()=>{stage=+b.dataset.stage;render();}));
  document.querySelector('#run-workflow').addEventListener('click',async()=>{
    if(stage<2){stage++;render();return;}
    const token=++runToken;
    const run=document.querySelector('#run-workflow');run.disabled=true;
    document.querySelector('#workflow-log').replaceChildren();
    const result=executePlaceOrder({emptyProducts:stage===3});
    for(const step of result.steps){
      await new Promise(resolve=>setTimeout(resolve,220));
      if(token!==runToken)return;
      document.querySelectorAll('[data-service]').forEach(s=>s.classList.toggle('active',+s.dataset.service===step.service));
      addTrace(step);
    }
    document.querySelectorAll('[data-service]').forEach(s=>s.classList.remove('active'));
    document.querySelector('#verification').textContent=result.endedEarly?'SUCCESS · No products: end after queryProducts. Order creation, inventory reservation and dispatch skipped.':'SUCCESS · Matching order reply received; inventory call returned 200; dispatch returned OUT_FOR_DELIVERY.';
    if(usesImplementations()){
      document.querySelector('#verification').append(' Same expected outcome with five simulated implementations.');
    }
    run.disabled=false;
  });
  render();
}
const theme=document.querySelector('#theme');try{if(localStorage.getItem('if-theme')==='dark')document.body.classList.add('dark');}catch{}theme?.addEventListener('click',()=>{document.body.classList.toggle('dark');try{localStorage.setItem('if-theme',document.body.classList.contains('dark')?'dark':'light');}catch{}});
document.querySelector('#share-manifesto')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);document.querySelector('#share-result').textContent=' Link copied.';}catch{document.querySelector('#share-result').textContent=' Copy this page’s address from your browser to share.';}});
function revealLinkedCase(){const id=decodeURIComponent(location.hash.slice(1));if(!id)return;const target=document.getElementById(id);if(target?.classList.contains('case-story')){const detail=target.querySelector('details');if(detail)detail.open=true;}}
revealLinkedCase();window.addEventListener('hashchange',revealLinkedCase);
