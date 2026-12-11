(()=>{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const P=document.body.dataset.day||'';
const E=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const st=document.createElement('style');
st.textContent='.vz{margin:1.1em 0}.vz figcaption{font-weight:700;font-size:.9rem;color:var(--mut);text-align:center;margin-bottom:.4em}.vz .ft{text-align:center;color:var(--mut);font-size:.85rem;margin-top:.3em}.vz svg{display:block;margin:0 auto;height:auto}.vz .m{fill:var(--fg);opacity:.72}svg[data-steps]{max-width:min(100%,483px)!important}'+
 '.vz rect.f1{fill:#cfe2ff;stroke:#5b8def}.vz rect.f2{fill:#e1d4fb;stroke:#8a63e0}.vz rect.f3{fill:#c9efd9;stroke:#34a56b}.vz rect.f4{fill:#ffe6a0;stroke:#e0a800}.vz rect.f5{fill:#ffd0d0;stroke:#e05555}.vz rect[class^=f]{stroke-width:1.6}'+
 '@media (prefers-color-scheme:dark){.vz rect.f1{fill:#1f3a66;stroke:#4f86e0}.vz rect.f2{fill:#3a2b66;stroke:#8a63e0}.vz rect.f3{fill:#1c4a33;stroke:#34a56b}.vz rect.f4{fill:#5a4710;stroke:#c99700}.vz rect.f5{fill:#5a2222;stroke:#e05555}}';
document.head.append(st);
const W=420;
const wrap=(t,n)=>{const w=String(t).split(' '),L=[];let c='';w.forEach(x=>{if((c+' '+x).trim().length>n&&c){L.push(c);c=x}else c=(c+' '+x).trim()});if(c)L.push(c);return L.length?L:['']};
const T=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.s||12}" text-anchor="${o.a||'start'}"${o.b?' font-weight="700"':''}${o.m?' class="m"':''}${o.f?` style="fill:${o.f}"`:''}>${t}</text>`;
const R=(x,y,w,h,c,r=8)=>`<rect class="${c.replace(/^s/,'f')}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
const fig=(cap,w,h,inner,ft,steps)=>`<figure class="vz"><figcaption>${cap}</figcaption><svg ${steps?'data-steps ':''}viewBox="0 0 ${w} ${Math.ceil(h)}" style="width:100%;max-width:${Math.round(w*1.15)}px" role="img" aria-label="${cap}">${inner}</svg>${ft?`<div class="ft">${ft}</div>`:''}</figure>`;
const dn=(x,y)=>`M${x} ${y}V${y+14}M${x-5} ${y+8}L${x} ${y+14}L${x+5} ${y+8}`;

const CN='①②③④⑤⑥⑦⑧⑨';
const flow=o=>{const bw=320,x0=(W-bw)/2,n=o.s.length,subs=o.s.map(s=>wrap(s[1]||'',46)),ml=Math.max(...subs.map(x=>x.length)),h=Math.max(56,36+ml*15);let y=8,body='',ar='';
 o.s.forEach((s,i)=>{body+=R(x0,y,bw,h,'s'+(i%5+1),10)+T(W/2,y+22,CN[i]+' '+s[0],{s:14,a:'middle',b:1})+subs[i].map((l,k)=>T(W/2,y+40+k*15,l,{s:12,a:'middle',m:1})).join('');
  if(i<n-1)ar+=`<path d="${dn(W/2,y+h)}"/>`;
  y+=h+(i<n-1?18:0)});
 if(o.loop){y+=24;body+=T(W/2,y,'↻ '+o.loop,{s:12,a:'middle',m:1})}
 return fig(o.cap,W,y+10,`<g stroke="currentColor" stroke-width="2" fill="none">${ar}</g>`+body,'',1)};
const stack=o=>{const tot=o.s.reduce((a,x)=>a+x[2],0),H=290,bw=320,x0=(W-bw)/2;let y=8,b='';
 o.s.forEach((s,i)=>{const h=Math.max(34,s[2]/tot*H);b+=R(x0,y,bw,h,'s'+(i%5+1),6)+(h>=48&&s[1]?T(W/2,y+h/2-2,s[0],{s:13,a:'middle',b:1})+T(W/2,y+h/2+14,s[1],{s:11,a:'middle',m:1}):T(W/2,y+h/2+4,s[0]+(s[1]?' · '+s[1]:''),{s:12.5,a:'middle',b:1}));y+=h+3});
 return fig(o.cap,W,y+28,b+T(W/2,y+16,o.foot||'',{s:12,a:'middle',m:1}))};

const cw8=s=>[...s].reduce((a,ch)=>a+(ch.charCodeAt(0)>127?12:8),0);
const chips=o=>{let y=6,b='';
 o.rows.forEach(r=>{b+=T(8,y+10,r.l,{s:12,m:1});y+=18;let x=8;const id=r.i.some(c=>c[1]),h=id?40:26;
  r.i.forEach((c,k)=>{const w=Math.max(30,cw8(c[0])+16);if(x+w>W-8){x=8;y+=h+6}
   b+=R(x,y,w,h,'s'+(k%5+1),7)+T(x+w/2,y+17,c[0].replace(/^ /,'·'),{s:13,a:'middle'})+(c[1]?T(x+w/2,y+33,c[1],{s:10,a:'middle',m:1}):'');x+=w+6});
  y+=h+14});
 return fig(o.cap,W,y,b,o.foot)};

const cmp=o=>{const n=o.cols.length,gap=10,cw=(W-16-(n-1)*gap)/n,ch=Math.floor(cw/6.4);let b='',H=0;
 o.cols.forEach((c,k)=>{const x=8+k*(cw+gap);let y=6;b+=T(x+cw/2,y+12,c.h,{s:13,a:'middle',b:1});y+=22;
  c.s.forEach((s,i)=>{const tl=wrap(s[0],ch-3),sub=wrap(s[1]||'',ch),has=!!s[1],h=12+tl.length*14+(has?sub.length*13:0)+6;
   b+=R(x,y,cw,h,'s'+((k+i)%5+1),8)+tl.map((l,j)=>T(x+cw/2,(has?y+16:y+h/2+4-(tl.length-1)*7)+j*14,l,{s:11.5,a:'middle',b:1})).join('')+(has?sub.map((l,j)=>T(x+cw/2,y+16+tl.length*14+j*13-1,l,{s:10.5,a:'middle',m:1})).join(''):'');y+=h;
   if(i<c.s.length-1){b+=T(x+cw/2,y+12,'↓',{s:13,a:'middle',m:1});y+=16}});H=Math.max(H,y)});
 return fig(o.cap,W,H+8,b)};

const seg=o=>{const tot=o.s.reduce((a,x)=>a+x[2],0),bw=W-20;let x=10,b='';
 o.s.forEach(s=>{const w=Math.max(6,s[2]/tot*bw);b+=R(x,8,w,28,s[3].replace('c','s'),4);x+=w});
 o.s.forEach((s,i)=>{const y=62+i*22;b+=R(10,y-12,14,14,s[3].replace('c','s'),3)+T(32,y,'<tspan font-weight="700">'+s[1]+'</tspan>  '+s[0],{s:12.5})});
 return fig(o.cap,W,62+o.s.length*22,b)};

const bars=o=>{const cols=o.cols||[{rows:o.rows}],n=cols.length,gap=14,cw=(W-16-(n-1)*gap)/n;let H=0,b='';
 cols.forEach((c,k)=>{const x=8+k*(cw+gap);let y=8;if(c.h){b+=T(x,y+10,c.h,{s:12,b:1});y+=22}
  c.rows.forEach(r=>{const lw=n>1?50:62,vw=n>1?30:48,bwid=cw-lw-vw,fc=r[2]==='k'?'var(--anab)':r[2]==='d'?'var(--mut)':'var(--defb)',op=r[2]==='d'?.35:1;
   b+=T(x,y+11,r[0],{s:n>1?11:12,m:1})+`<rect x="${x+lw}" y="${y+2}" width="${bwid}" height="11" rx="5" style="fill:var(--bd);stroke:none"/><rect x="${x+lw}" y="${y+2}" width="${Math.max(2,bwid*Math.min(1,r[1]/(o.max||100)))}" height="11" rx="5" style="fill:${fc};opacity:${op};stroke:none"/>`+T(x+cw,y+11,r[1]+(o.unit||'%'),{s:11,a:'end',m:1});y+=20});H=Math.max(H,y)});
 return fig(o.cap,W,H+4,b,o.foot)};
const tbars=o=>bars({cap:o.cap,foot:o.foot,cols:o.T.map(Tm=>{const s=o.logits.map(x=>x/Tm),m=Math.max(...s),e=s.map(x=>Math.exp(x-m)),z=e.reduce((a,b)=>a+b);return{h:'T = '+Tm+(Tm<1?' (sharper)':Tm>1?' (flatter)':' (as trained)'),rows:e.map((x,i)=>[o.labels[i],Math.round(x/z*100)])}})});

const lanes=o=>{let y=8,b='';
 o.rows.forEach((r,i)=>{const n=r.length,gap=10,bw=Math.min(n===1?340:n===2?200:130,(W-16-(n-1)*gap)/n),x0=(W-(n*bw+(n-1)*gap))/2,ch=Math.floor(bw/6.2);
  const hs=r.map(x=>12+wrap(x[0],ch-3).length*15+(x[1]?wrap(x[1],ch).length*13:0)+6),h=Math.max(...hs,34);
  r.forEach((x,j)=>{const xx=x0+j*(bw+gap),tl=wrap(x[0],ch-3);b+=R(xx,y,bw,h,'s'+((i+j)%5+1),9)+tl.map((l,k)=>T(xx+bw/2,(x[1]?y+17:y+h/2+4-(tl.length-1)*7.5)+k*15,l,{s:12.5,a:'middle',b:1})).join('')+(x[1]?wrap(x[1],ch).map((l,k)=>T(xx+bw/2,y+17+tl.length*15+k*13-2,l,{s:10.5,a:'middle',m:1})).join(''):'')});
  y+=h;if(i<o.rows.length-1){b+=`<path d="${dn(W/2,y+2)}" stroke="currentColor" stroke-width="2" fill="none"/>`;y+=20}});
 return fig(o.cap,W,y+8,b)};

const patches=o=>{const s=Math.min(44,Math.floor((W-40)/o.c)),x0=(W-o.c*s)/2,n=o.r*o.c;let b='';
 for(let i=0;i<n;i++){const r=Math.floor(i/o.c),c=i%o.c;b+=`<rect x="${x0+c*s}" y="${8+r*s}" width="${s-3}" height="${s-3}" rx="4" style="fill:hsl(${i*37%360} 55% 42%);stroke:none"/>`+T(x0+c*s+(s-3)/2,8+r*s+(s-3)/2+4,i+1,{s:10,a:'middle',f:'#fff'})}
 let y=8+o.r*s+10;b+=T(W/2,y+8,'↓ each patch becomes one token',{s:12,a:'middle',m:1});y+=20;
 const k=Math.min(n,7),tw=k*42+64;let x=(W-tw)/2;for(let i=0;i<k;i++){b+=R(x,y,38,24,'s'+(i%5+1),6)+T(x+19,y+16,'p'+(i+1),{s:11,a:'middle'});x+=42}b+=R(x,y,62,24,'s1',6)+T(x+31,y+16,'… p'+n,{s:11,a:'middle'});
 return fig(o.cap,W,y+34,b)};
const V={flow,stack,chips,cmp,seg,bars,tbars,lanes,patches};

const SP={
d1:[
 {main:1,t:'flow',cap:'One loop of an LLM: text in, next token out',s:[['Text in','“The famous Hyderabadi …”'],['Tokens','The · famous · Hyder · abadi'],['Numbers','each token → an embedding'],['Layers','tokens look at each other'],['Probabilities','biryani 71% · haleem 12% …'],['Pick + append','“… biryani” goes back in']],loop:'repeats until the answer is complete'},
 {at:'4 ·',t:'chips',cap:'What tokens look like (illustrative split and ids)',rows:[{l:'Text: “The famous Hyderabadi biryani”',i:[['The','464'],[' famous','3814'],[' Hyder','21017'],['abadi','5342'],[' biryani','60113']]}],foot:'Each chunk gets an id, then a list of numbers (its embedding).'},
 {at:'5 ·',t:'cmp',cap:'Three things that look alike but work differently',cols:[{h:'Database',s:[['Query','SELECT … WHERE'],['Finds a stored row','exact match'],['Returns that row','same every time']]},{h:'Search engine',s:[['Query','keywords'],['Looks up an index','pages on the web'],['Returns links','you read them']]},{h:'LLM',s:[['Prompt','your text'],['Predicts tokens','from learned numbers'],['Generates new text','not looked up']]}]},
 {at:'7 ·',t:'flow',cap:'From base model to chat assistant',s:[['Pre-training','predict the next token on huge text'],['Base model','brilliant autocomplete, not helpful'],['SFT','learn from question → answer examples'],['RLHF','humans rank answers, model is nudged'],['Chat assistant','follows instructions, hedges, refuses']]}
],
d2:[
 {main:1,t:'stack',cap:'The context window is one shared budget',s:[['System prompt','rules + role, sent every call',1],['Chat history','resent in full on every turn',3],['Retrieved docs (RAG)','pasted-in knowledge',2],['Your question','',1],['Room for the answer','reserved output budget',1.6]],foot:'input + output ≤ window limit'},
 {at:'4 ·',t:'chips',cap:'Same meaning, different token counts (illustrative)',rows:[{l:'English: 5 tokens',i:[['The'],[' famous'],[' Hyder'],['abadi'],[' biryani']]},{l:'Hindi or Telugu: more, smaller pieces',i:[['प्र'],['सिद्ध'],[' है'],['दरा'],['बादी'],[' बि'],['रया'],['नी']]}],foot:'More tokens means more cost and less room in the window.'},
 {at:'5 ·',t:'seg',cap:'Where the time goes (example: 8.5 s in total)',s:[['wait for first token','0.5 s',0.5,'c5'],['generating 400 tokens at 50 per second','8 s',8,'c1']]},
 {at:'5 ·',t:'seg',cap:'Where the money goes (example: $0.010 per call)',s:[['input: 3,000 tokens','$0.006',6,'c2'],['output: 500 tokens','$0.004',4,'c3']]},
 {at:'7 ·',t:'bars',cap:'Why long chats get pricier: input tokens per turn (illustrative)',rows:[['Turn 1',800],['Turn 2',1100],['Turn 3',1400],['Turn 4',1700],['Turn 5',2000]],max:2000,unit:' tok',foot:'The whole history is resent every turn, so the input keeps growing.'}
],
d3:[
 {main:1,t:'flow',cap:'How any input becomes a reply',s:[['Inputs','text · image · audio · PDF'],['Slice into pieces','words · image patches · audio frames'],['Map to numbers','every piece → an embedding'],['Attend','every piece looks at every other'],['Reply','the next token comes out']]},
 {at:'3 ·',t:'lanes',cap:'Different inputs, one model',rows:[[['Text'],['Image'],['Audio']],[['Tokens in one shared number space']],[['The same attention layers']],[['Next token out']]]},
 {at:'4 ·',t:'patches',cap:'An image becomes a grid of patch tokens (4 × 6 shown)',r:4,c:6},
 {at:'5 ·',t:'flow',cap:'One attention step for one token',s:[['Query','what this token needs'],['Compare with Keys','dot product ÷ √d'],['softmax','scores → weights that sum to 1'],['Blend Values','weighted sum'],['New vector','the token now carries context']]}
],
d4:[
 {main:1,t:'flow',cap:'From scores to one chosen token',s:[['Scores (logits)','one raw score per token'],['÷ temperature','low = sharper · high = flatter'],['softmax','scores → probabilities'],['Trim: top-k / top-p','drop unlikely tokens'],['Sample one token','append it and repeat']]},
 {at:'3 ·',t:'tbars',cap:'Temperature reshapes the same scores',logits:[3,1.4,.7,.2],labels:['biryani','haleem','kebab','chai'],T:[0.3,1,2],foot:'Low T: one clear winner. High T: nearly a coin toss.'},
 {at:'5 ·',t:'bars',cap:'Trimming the tail (green = kept, grey = dropped)',cols:[{h:'top-k = 3',rows:[['biryani',55,'k'],['haleem',20,'k'],['kebab',12,'k'],['chai',8,'d'],['dum',5,'d']]},{h:'top-p = 0.9',rows:[['biryani',55,'k'],['haleem',20,'k'],['kebab',12,'k'],['chai',8,'k'],['dum',5,'d']]}],foot:'top-k always keeps 3. top-p keeps tokens until their total reaches 90%, here 4.'},
 {at:'6 ·',t:'cmp',cap:'Where the thinking happens',cols:[{h:'Normal model',s:[['Question',''],['Answer straight away','fast, cheaper']]},{h:'Reasoning model',s:[['Question',''],['Thinking tokens','hidden scratchpad, billed as output'],['Answer','better on multi-step problems']]}]}
],
d5:[
 {main:1,t:'flow',cap:'What the playground does',s:[['Prompt in','text + expected answer length'],['Estimate tokens','chars ÷ 4, or a real tokenizer'],['Pick model prices','from prices.json'],['Compute cost','in × price + out × price'],['Show result','CLI first, then an API']]},
 {at:'Part A',top:1,t:'flow',cap:'Your week 1 in one line',s:[['Day 1','an LLM predicts the next token'],['Day 2','tokens, window, cost, latency'],['Day 3','attention and Q, K, V'],['Day 4','temperature, top-k, top-p'],['Day 5','build: LLM playground']]}
],
d6:[
 {main:1,t:'lanes',cap:'One core, two doors',rows:[[['Core logic','playground_core.py + prices.json']],[['CLI door','python playground.py'],['API door','FastAPI: POST /estimate']],[['Tests','pytest + TestClient'],['README + push + pin','what · demo · run']]]},
 {at:'The API in 20 lines',t:'flow',cap:'Life of one request',s:[['Client','POST /estimate {text, model}'],['Pydantic','validates the body'],['Lookup','prices.json[model] (404 if missing)'],['estimate_cost','tokens × price'],['Response','JSON with tokens and costs']]}
],
d7:[
 {main:1,t:'flow',cap:'How a confident wrong answer appears',s:[['Question','rare fact or obscure source'],['Predict likely words','pattern of a good answer'],['No fact check','nothing verifies the claim'],['Fluent, confident answer','tone is just style'],['Looks right, may be wrong','nobody warned you']]},
 {at:'3 ·',t:'cmp',cap:'Ungrounded vs grounded answers',cols:[{h:'Ungrounded',s:[['Question',''],['Model memory only','recalls patterns'],['Answer','may be invented']]},{h:'Grounded (RAG)',s:[['Question',''],['Retrieve sources','your documents'],['Model reads them','answers only from text'],['Answer + citation','you can check']]}]},
 {at:'5 ·',t:'chips',cap:'Six places LLMs slip',rows:[{l:'Give each one a test case',i:[['Facts'],['Citations'],['Maths'],['Stale news'],['Long input'],['Instructions']]}]},
 {at:'8 ·',t:'flow',cap:'The failure test set loop',s:[['Collect tricky prompts','6 categories, 10+ cases'],['Write pass rules','must and must-not words'],['Run the model','same settings every time'],['Score and log','pass rate by category'],['Change one thing','prompt, model or retrieval']],loop:'re-run the set and compare'},
 {at:'8 ·',t:'bars',cap:'What a report looks like (illustrative pass rate)',rows:[['Facts',70],['Citations',35],['Maths',55],['Stale',30],['Format',85]],foot:'The weakest category tells you what to fix first.'}
],
d8:[
 {main:1,t:'flow',cap:'From raw text to a chat assistant',s:[['Pre-training','read huge text, predict the next token'],['Base model','knows a lot, only continues text'],['SFT','learn from prompt + good answer pairs'],['RLHF','learn which answers humans prefer'],['Chat assistant','follows instructions, hedges, refuses']]},
 {at:'3 ·',t:'lanes',cap:'Where a model can run',rows:[[['Closed API','provider runs it'],['Managed platform','in your cloud account'],['Open weights','you run it']],[['More convenience and less control  →  more control and more work']]]},
 {at:'4 ·',t:'chips',cap:'What each stage learns from',rows:[{l:'Pre-training reads',i:[['web pages'],['books'],['code'],['articles']]},{l:'SFT studies',i:[['prompt → good answer'],['thousands of pairs']]},{l:'RLHF compares',i:[['answer A beats B'],['humans rank answers']]}]},
 {at:'5 ·',t:'flow',cap:'How to choose a model',s:[['Define the task','inputs, outputs, must-haves'],['Shortlist','leaderboards + your limits'],['Test on your examples','10 to 30 real cases'],['Compare','quality · speed · cost'],['Decide and pin','exact version, re-test on change']],loop:'re-run your examples when the model changes'},
 {at:'5 ·',t:'bars',cap:'Same 20 examples, three models (illustrative quality)',rows:[['Model A',90],['Model B',75],['Model C',55]],foot:'Quality is one column. Add speed and cost before you decide.'}
],
d9:[
 {main:1,t:'flow',cap:'One API call, start to finish',s:[['Build the messages','system + history + new user message'],['Send the call','key + model name + settings'],['Model reads the list','no memory from earlier calls'],['Read the response','text + token usage + stop reason'],['Append the reply','ready for the next turn']],loop:'next turn: resend everything'},
 {at:'3 ·',t:'lanes',cap:'Who writes which message',rows:[[['System','rules, written by you'],['User','the person’s words'],['Assistant','the model’s earlier replies']],[['All sent as one list, in full, on every call']]]},
 {at:'4 ·',t:'bars',cap:'Why long chats get pricier: input tokens per turn (illustrative)',rows:[['Turn 1',300],['Turn 2',650],['Turn 3',1000],['Turn 4',1350],['Turn 5',1700]],max:1700,unit:' tok',foot:'The history is resent and billed on every call, so the input keeps growing.'},
 {at:'5 ·',t:'cmp',cap:'The same question, two ways to send it',cols:[{h:'Last message only',s:[['Messages sent','system + “What is my name?”'],['Model sees one question','no earlier turns'],['Reply','“I don’t know your name”']]},{h:'Full history',s:[['Messages sent','system + every earlier turn'],['Model sees the whole chat','“My name is Vikas” is in it'],['Reply','“Your name is Vikas”']]}]},
 {at:'5 ·',t:'seg',cap:'Where one call’s money goes (illustrative: $0.0012 in total)',s:[['input: 85 tokens at $3 per million','$0.0003',0.255,'c2'],['output: 62 tokens at $15 per million','$0.0009',0.93,'c3']]}
],
d10:[
 {main:1,t:'flow',cap:'From schema to a decision',s:[['Define the schema','fields, types, required, allowed values'],['Ask for that shape','structured-output call'],['Parse the reply','text becomes your Pydantic object'],['Validate','type, range, allowed values'],['Decide','use it, retry with the error, or reject']],loop:'failed? send the error back (cap the tries)'},
 {at:'3 ·',t:'cmp',cap:'Asking politely vs asking with a schema',cols:[{h:'JSON in the prompt',s:[['Prompt','“please reply in JSON”'],['Reply','maybe extra words or a missing field'],['Your code','crashes some of the time']]},{h:'Structured output',s:[['Schema','amount > 0, category from a list'],['Reply','parsed into the schema'],['Your code','typed data, or a clear error']]}]},
 {at:'4 ·',t:'chips',cap:'What a schema pins down',rows:[{l:'Fields',i:[['merchant: text'],['paid_on: date'],['amount: number > 0']]},{l:'Allowed values',i:[['food'],['travel'],['shopping'],['other']]},{l:'Nesting',i:[['items: a list'],['each: name + price']]}]},
 {at:'5 ·',t:'seg',cap:'Ten receipts through a schema (illustrative)',s:[['valid and correct','6',6,'c3'],['valid but wrong','2',2,'c4'],['failed validation','2',2,'c5']]}
],
d11:[
 {main:1,t:'flow',cap:'The tool-calling loop',s:[['User asks','the model also sees your tool list'],['Model asks for a tool','name + inputs + an ID'],['Your code runs it','validate the inputs first'],['Send the result back','with the same ID'],['Model gives the answer','written from the tool result']],loop:'another tool needed? repeat steps 2 to 4'},
 {at:'3 ·',t:'lanes',cap:'Who does what',rows:[[['Model','picks the tool and fills the inputs']],[['Your code','validates, runs the tool, returns the result']],[['Model','reads the result and writes the answer']]]},
 {at:'4 ·',t:'chips',cap:'What travels in each direction',rows:[{l:'Model’s request',i:[['tool name'],['inputs'],['call id']]},{l:'Your reply',i:[['same call id'],['result or error']]},{l:'Tool definition',i:[['name'],['description'],['typed inputs']]}]},
 {at:'5 ·',t:'cmp',cap:'Two ways to design the same tool',cols:[{h:'Clear design',s:[['Name','convert_currency'],['Inputs','amount, from, to'],['Description','says when to use it']]},{h:'Vague design',s:[['Name','do_stuff'],['Inputs','one big text field'],['Description','“helps with things”']]}]},
 {at:'5 ·',t:'seg',cap:'One tool question, where the time goes (illustrative: 2.5 s)',s:[['model call 1: decide and ask','0.8 s',0.8,'c1'],['your tool runs','0.3 s',0.3,'c3'],['model call 2: write the answer','1.4 s',1.4,'c4']]}
],
d12:[
 {main:1,t:'flow',cap:'Receipt in, checked data out',s:[['Messy text in','a receipt, in any style'],['Ask for the schema','structured-output call'],['Validate','type, range, allowed values'],['Retry with the error','only if invalid, max 2 tries'],['Return the result','clean data, or a clear error']],loop:'valid? stop. invalid? send the error back'},
 {at:'Part A',top:1,t:'flow',cap:'Your week 2 in one line',s:[['Day 7','where LLMs fail, and how to test it'],['Day 8','choosing a model: pre-training, SFT, RLHF'],['Day 9','API calls: messages, roles, usage'],['Day 10','structured output and validation'],['Day 11','tools: the model asks, your code acts']]},
 {at:'Build steps',t:'seg',cap:'Where the session goes (about 2 hours 20)',s:[['setup, README and commits','25 min',25,'c1'],['schema and the extract loop','45 min',45,'c2'],['fake-model tests','25 min',25,'c3'],['real model and the eval set','45 min',45,'c4']]},
 {at:'Repo layout',t:'cmp',cap:'Two kinds of ask',cols:[{h:'Fake model (tests)',s:[['Scripted replies','good, bad, bad then good'],['Free and instant','no key needed'],['Proves the loop','retry and give-up paths']]},{h:'Real model (run)',s:[['Real replies','messy and surprising'],['Costs tokens and time','needs a key'],['Shows real accuracy','measured on 10 receipts']]}]}
],
d13:[
 {main:1,t:'flow',cap:'The measure and improve loop',s:[['Run the eval set','10 messy receipts, real model'],['Score each one','correct, valid but wrong, or failed'],['Group the failures','dates, amounts, categories, other'],['Change one thing','prompt, schema note or a pre-clean step'],['Re-run and compare','better than the baseline? ship it']],loop:'not better? undo it and try one other change'},
 {at:'4 ·',t:'seg',cap:'Where the session goes (about 2 hours 25)',s:[['run and score the receipts','35 min',35,'c1'],['fix one thing and re-run','30 min',30,'c2'],['CLI','20 min',20,'c3'],['README, tag and pin','30 min',30,'c4'],['Month 1 recap','30 min',30,'c5']]},
 {at:'The eval loop',t:'bars',cap:'Failures by type in one run (illustrative)',rows:[['Dates',4],['Amounts',2],['Category',1],['Other',1]],max:4,unit:' failed',foot:'Fix the tallest bar first.'},
 {at:'5 ·',t:'cmp',cap:'One change, measured',cols:[{h:'Run 1 (baseline)',s:[['Valid','8 of 10'],['Correct','5 of 10'],['Biggest failure','dates read as month/day']]},{h:'Run 2 (one change)',s:[['Valid','9 of 10'],['Correct','7 of 10'],['Biggest failure','amounts with commas']]}]}
],
d14:[
 {main:1,t:'flow',cap:'Life of a request that can fail',s:[['Send with a timeout','never wait forever'],['Stream the answer','show pieces, keep them all'],['If it fails, classify it','temporary or permanent?'],['Wait, then retry','longer each time, capped'],['Succeed or say so clearly','a message, not a stack trace']],loop:'temporary error: wait and retry (max 3)'},
 {at:'3 ·',t:'lanes',cap:'Which errors deserve a retry',rows:[[['Temporary: retry','429 · 500 · 503 · timeout'],['Permanent: fail fast','401 bad key · 400 bad request']],[['Answer failed validation: retry with the error (Day 10)']]]},
 {at:'4 ·',t:'cmp',cap:'Same total time, different feel',cols:[{h:'No streaming',s:[['User asks',''],['Blank screen','about 10 s of waiting'],['Whole answer appears','all at once']]},{h:'Streaming',s:[['User asks',''],['First words appear','after about 1 s'],['Words keep arriving','done at the same 10 s']]}]},
 {at:'5 ·',t:'bars',cap:'Backoff: each wait is longer (illustrative)',rows:[['Retry 1',1],['Retry 2',2],['Retry 3',4],['Retry 4',8]],max:8,unit:' s',foot:'Add a small random jitter to every wait. Most apps stop after 3 or 4 retries.'},
 {at:'5 ·',t:'bars',cap:'Time for 200 requests, relative (illustrative)',rows:[['1 at once',100],['5 at once',22],['20 at once',8]],foot:'20 at once may be faster, but it invites 429s. Cap the number in flight.'}
],
d15:[
 {main:1,t:'flow',cap:'Where each part goes in a prompt',s:[['System rules','stable: role and constraints'],['Context','long documents first, each labelled'],['Instruction','what to do with them'],['Input','the text to work on, in delimiters'],['Output format','what the answer looks like']]},
 {at:'3 ·',t:'cmp',cap:'One blob against a structured prompt',cols:[{h:'One long paragraph',s:[['Everything mixed','task, background and data'],['Model guesses','what is a command'],['Answers vary','and can be hijacked']]},{h:'Four pillars + delimiters',s:[['Parts are labelled','instruction, context, input, format'],['Data sits in tags','marked as material'],['Answers are steady','easy to test']]}]},
 {at:'4 ·',t:'chips',cap:'The parts of a prompt',rows:[{l:'Four pillars',i:[['instruction'],['context'],['input'],['output format']]},{l:'Two extras',i:[['constraints'],['examples (Day 16)']]},{l:'Delimiter styles',i:[['triple quotes'],['XML-style tags'],['headings']]}]},
 {at:'5 ·',t:'lanes',cap:'Which message holds what',rows:[[['System message','stable rules: role, limits, what never to do']],[['User message','context, task, the input in delimiters, the format']]]}
]
};

const place=sp=>{
 const node=E(V[sp.t](sp));
 if(sp.main){const sv=$('main>svg[data-steps]');if(sv)sv.replaceWith(node);return}
 const hs=$$('main h2,main h3'),i=hs.findIndex(h=>h.textContent.trim().startsWith(sp.at));if(i<0)return;
 if(sp.top)hs[i].after(node);else{const nx=hs[i+1];if(nx)nx.before(node);else{const nv=$$('main .nav');const l=nv[nv.length-1];l?l.before(node):$('main').append(node)}}};
(SP[P]||[]).forEach(sp=>{try{place(sp)}catch(e){}});

const steps=svg=>{const Rr=$$('rect',svg),Tt=$$('text',svg),A=$$('g path',svg),N=Rr.length;
 const b=Rr.map(r=>[+r.getAttribute('y'),+r.getAttribute('y')+ +r.getAttribute('height')]);
 const own=Tt.map(t=>b.findIndex(([a,z])=>+t.getAttribute('y')>=a&&+t.getAttribute('y')<z));let n=N,tm;
 const ap=()=>{Rr.forEach((r,i)=>r.style.opacity=i<n?1:.12);Tt.forEach((t,j)=>t.style.opacity=own[j]<0||own[j]<n?1:.08);A.forEach((p,j)=>p.style.opacity=(j<N-1?j<n-1:n===N)?1:.1)};
 const c=E('<div class="ctl"><button data-a="p">▶ Play step by step</button><button data-a="a">Show all</button></div>');svg.after(c);
 c.onclick=e=>{const a=e.target.dataset.a;clearInterval(tm);if(a==='a'){n=N;ap()}if(a==='p'){n=0;ap();tm=setInterval(()=>{n++;ap();if(n>=N){clearInterval(tm);if(window.ML)ML.award('anim-'+P,3,'Diagram watched')}},800)}}};
$$('svg[data-steps]').forEach(steps);
})();
