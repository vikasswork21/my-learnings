(()=>{
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const P=document.body.dataset.day||'';
const E=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const st=document.createElement('style');
st.textContent='.vz{margin:1.1em 0}.vz figcaption{font-weight:700;font-size:.9rem;color:var(--mut);text-align:center;margin-bottom:.4em}.vz .ft{text-align:center;color:var(--mut);font-size:.85rem;margin-top:.3em}.vz svg{display:block;margin:0 auto;height:auto}.vz .m{fill:var(--fg);opacity:.72}svg[data-steps]{max-width:min(100%,483px)!important}'+
 '.mm-bar{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap;margin-bottom:.45em;font-size:.8rem;color:var(--mut)}'+
 '.mm-bar button{padding:.2em .65em;font-size:.82rem;border-radius:6px}'+
 '.mm-vp{overflow:hidden;border:1px solid var(--bd);border-radius:12px;background:var(--card);touch-action:none;cursor:default;user-select:none}'+
 '.mm-vp svg{max-width:100%!important;width:100%}.mm-b{cursor:pointer;transition:opacity .2s}.mm-b.dim{opacity:.28}'+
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
const mindmap=o=>{const MW=640,MH=400,cols=['s1','s5','s3','s4'],strokes=['var(--whyb)','var(--warnb)','var(--anab)','var(--keyb)'];
 const pos=[[16,22],[412,22],[16,238],[412,238]],cw=212,ch=140;
 let curves='',cards='';
 o.branches.slice(0,4).forEach((br,i)=>{const [x,y]=pos[i],right=i%2===1,bot=i>=2;
  const sx=right?405:235,sy=bot?212:188,tx=right?x:x+cw,ty=y+ch/2,mx=(sx+tx)/2;
  curves+=`<path d="M${sx} ${sy} C${mx} ${sy},${mx} ${ty},${tx} ${ty}" stroke="${strokes[i]}" stroke-width="2.2" fill="none" opacity=".85"/>`;
  const lines=br.items.slice(0,4).map((it,k)=>wrap('• '+it,31).slice(0,2)).flat().slice(0,6);
  cards+=`<g class="mm-b" data-bi="${i}">${R(x,y,cw,ch,cols[i],12)}${T(x+12,y+22,br.h,{s:13,b:1})}${lines.map((l,k)=>T(x+12,y+44+k*16,l,{s:11,m:1})).join('')}</g>`;
 });
 const hub=`${R(235,166,170,68,'s2',14)}${T(320,196,o.center[0],{s:14,a:'middle',b:1})}${o.center[1]?T(320,216,o.center[1],{s:11,a:'middle',m:1}):''}`;
 return `<figure class="vz mm"><figcaption>${o.cap}</figcaption><div class="mm-bar"><button type="button" data-z="-1">−</button><button type="button" data-z="0">Reset</button><button type="button" data-z="1">+</button><button type="button" data-rec="1">🙈 Recall</button><span>Scroll to zoom · Click branch to focus</span></div><div class="mm-vp"><svg viewBox="0 0 ${MW} ${MH}" role="img" aria-label="${o.cap}"><g class="mm-g">${curves}${cards}${hub}</g></svg></div>${o.foot?`<div class="ft">${o.foot}</div>`:''}</figure>`;
};

const summary=o=>{const SW=560,cw=256,ch=116,gap=16,x0=16,y0=42,cols=['s1','s5','s3','s4'];
 let b=T(SW/2,18,o.sub||'Key takeaways from today',{s:12,a:'middle',m:1});
 o.cards.slice(0,4).forEach((c,i)=>{const col=i%2,row=Math.floor(i/2),x=x0+col*(cw+gap),y=y0+row*(ch+14);
  const lines=wrap(c[1],38).slice(0,4);
  b+=R(x,y,cw,ch,cols[i],12)+T(x+14,y+24,c[0],{s:13,b:1})+lines.map((l,k)=>T(x+14,y+46+k*16,l,{s:11.5,m:1})).join('');
 });
 const H=y0+Math.ceil(o.cards.length/2)*(ch+14)+4;
 return `<figure class="vz"><figcaption>${o.cap}</figcaption><svg viewBox="0 0 ${SW} ${H}" style="width:100%;max-width:560px" role="img" aria-label="${o.cap}">${b}</svg></figure>`;
};

const V={flow,stack,chips,cmp,seg,bars,tbars,lanes,patches,mindmap,summary};

const SP={
d1:[
 {main:1,t:'flow',cap:'One loop of an LLM: text in, next token out',s:[['Text in','“The famous Hyderabadi …”'],['Tokens','The · famous · Hyder · abadi'],['Numbers','each token → an embedding'],['Layers','tokens look at each other'],['Probabilities','biryani 71% · haleem 12% …'],['Pick + append','“… biryani” goes back in']],loop:'repeats until the answer is complete'},
 {at:'4 ·',t:'chips',cap:'What tokens look like (illustrative split and ids)',rows:[{l:'Text: “The famous Hyderabadi biryani”',i:[['The','464'],[' famous','3814'],[' Hyder','21017'],['abadi','5342'],[' biryani','60113']]}],foot:'Each chunk gets an id, then a list of numbers (its embedding).'},
 {at:'5 ·',t:'cmp',cap:'Three things that look alike but work differently',cols:[{h:'Database',s:[['Query','SELECT … WHERE'],['Finds a stored row','exact match'],['Returns that row','same every time']]},{h:'Search engine',s:[['Query','keywords'],['Looks up an index','pages on the web'],['Returns links','you read them']]},{h:'LLM',s:[['Prompt','your text'],['Predicts tokens','from learned numbers'],['Generates new text','not looked up']]}]},
 {at:'7 ·',t:'flow',cap:'From base model to chat assistant',s:[['Pre-training','predict the next token on huge text'],['Base model','brilliant autocomplete, not helpful'],['SFT','learn from question → answer examples'],['RLHF','humans rank answers, model is nudged'],['Chat assistant','follows instructions, hedges, refuses']]},
 {at:'8 ·',t:'mindmap',cap:'Mind map: the full Day 1 mental model',center:['What an LLM Does','Next-token predictor'],branches:[
  {h:'1. How It Works (TTNLP)',items:['Text → Tokens (chunks)','Numbers (embeddings)','Layers refine context','Probabilities → pick → loop']},
  {h:'2. What It Is NOT',items:['Not a database (no rows)','Not a search engine (no web)','Not if/else rules (weights)']},
  {h:'3. Base to Chat',items:['Pre-training → base model','SFT → Q&A instructions','RLHF → human preferences']},
  {h:'4. Key Reality',items:['Samples from probabilities','Likely ≠ True (hallucination)','Confidence ≠ Evidence']}
 ]},
 {at:'12 ·',t:'summary',cap:'Day 1 Conclusion: What an LLM Does',sub:'Everything from today in four visual takeaways',cards:[
  ['1. Next-Token Loop (TTNLP)','Text → Tokens → Numbers → Layers → Probabilities. Picks one token, appends it, and repeats.'],
  ['2. Generated, Not Looked Up','Like a chai-stall friend completing sentences from patterns. Likely ≠ True; confidence ≠ evidence.'],
  ['3. 3-Stage Chat Training','Pre-training (base) → SFT (Q&A examples) → RLHF (human preferences) turns autocomplete into an assistant.'],
  ['4. Sampling & Scale','Sampling explains varied answers. 8B/70B = learned parameters; bigger ≠ always better.']
 ]}
],
d2:[
 {main:1,t:'stack',cap:'The context window is one shared budget',s:[['System prompt','rules + role, sent every call',1],['Chat history','resent in full on every turn',3],['Retrieved docs (RAG)','pasted-in knowledge',2],['Your question','',1],['Room for the answer','reserved output budget',1.6]],foot:'input + output ≤ window limit'},
 {at:'4 ·',t:'chips',cap:'Same meaning, different token counts (illustrative)',rows:[{l:'English: 5 tokens',i:[['The'],[' famous'],[' Hyder'],['abadi'],[' biryani']]},{l:'Hindi or Telugu: more, smaller pieces',i:[['प्र'],['सिद्ध'],[' है'],['दरा'],['बादी'],[' बि'],['रया'],['नी']]}],foot:'More tokens means more cost and less room in the window.'},
 {at:'5 ·',t:'seg',cap:'Where the time goes (example: 8.5 s in total)',s:[['wait for first token','0.5 s',0.5,'c5'],['generating 400 tokens at 50 per second','8 s',8,'c1']]},
 {at:'5 ·',t:'seg',cap:'Where the money goes (example: $0.010 per call)',s:[['input: 3,000 tokens','$0.006',6,'c2'],['output: 500 tokens','$0.004',4,'c3']]},
 {at:'7 ·',t:'bars',cap:'Why long chats get pricier: input tokens per turn (illustrative)',rows:[['Turn 1',800],['Turn 2',1100],['Turn 3',1400],['Turn 4',1700],['Turn 5',2000]],max:2000,unit:' tok',foot:'The whole history is resent every turn, so the input keeps growing.'},
 {at:'8 ·',t:'mindmap',cap:'Mind map: tokens, window, cost & latency',center:['4 Numbers','Every LLM Call'],branches:[
  {h:'1. Tokens (from Day 1)',items:['~0.75 English words / token','Non-English = more tokens','Both input & output billed']},
  {h:'2. Context Window',items:['System + history + RAG + reply','One shared fixed budget','Overflow → older turns cut']},
  {h:'3. Cost',items:['Output costs 3–5× input','History resent every turn','Trim or summarize old turns']},
  {h:'4. Latency',items:['TTFT: wait for 1st token','Throughput: tokens / sec','Streaming hides the wait']}
 ]},
 {at:'12 ·',t:'summary',cap:'Day 2 Conclusion: The 4 Numbers',sub:'Tokens, context window, cost and latency',cards:[
  ['1. Tokens Are the Meter','Words split into chunks (~3/4 word in English, more in Hindi/Telugu). You pay per token.'],
  ['2. One Shared Window','System prompt, full history, RAG docs, and output share one limit.'],
  ['3. Output Costs More','Output tokens cost ~3–5x input; long chats re-send history every turn.'],
  ['4. TTFT vs. Throughput','TTFT = time to first token; throughput = tokens/sec. Stream to feel fast.']
 ]}
],
d3:[
 {main:1,t:'flow',cap:'How any input becomes a reply',s:[['Inputs','text · image · audio · PDF'],['Slice into pieces','words · image patches · audio frames'],['Map to numbers','every piece → an embedding'],['Attend','every piece looks at every other'],['Reply','the next token comes out']]},
 {at:'3 ·',t:'lanes',cap:'Different inputs, one model',rows:[[['Text'],['Image'],['Audio']],[['Tokens in one shared number space']],[['The same attention layers']],[['Next token out']]]},
 {at:'4 ·',t:'patches',cap:'An image becomes a grid of patch tokens (4 × 6 shown)',r:4,c:6},
 {at:'5 ·',t:'flow',cap:'One attention step for one token',s:[['Query','what this token needs'],['Compare with Keys','dot product ÷ √d'],['softmax','scores → weights that sum to 1'],['Blend Values','weighted sum'],['New vector','the token now carries context']]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: multimodal & attention (Q, K, V)',center:['Multimodal &','Attention (Q,K,V)'],branches:[
  {h:'1. Shared Token Space',items:['Text, image patches, audio','All become embeddings (Day 1)','Same layers process all']},
  {h:'2. Q, K, V Roles',items:['Query: what I am looking for','Key: what I advertise','Value: what I share if matched']},
  {h:'3. Attention Math',items:['Score = (Q · K) ÷ √d','Softmax → weights sum to 1','Output = weighted sum of V']},
  {h:'4. Limits & Cost',items:['Every token attends to all','Cost grows as O(n²) with n','Long context = heavy compute']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 3 Conclusion: Multimodal & Attention',sub:'One number space, three vectors, quadratic cost',cards:[
  ['1. Everything Becomes Tokens','Text pieces, image patches, and audio frames map into one shared embedding space.'],
  ['2. Query, Key, Value','Q asks, K advertises, V supplies. Matching Q and K decides how much V to blend in.'],
  ['3. Softmax Blending','Scores divide by √d, turn into weights summing to 1, and blend the Values.'],
  ['4. Quadratic Cost O(n²)','Every token checks every other token—doubling context quadruples attention work.']
 ]}
],
d4:[
 {main:1,t:'flow',cap:'From scores to one chosen token',s:[['Scores (logits)','one raw score per token'],['÷ temperature','low = sharper · high = flatter'],['softmax','scores → probabilities'],['Trim: top-k / top-p','drop unlikely tokens'],['Sample one token','append it and repeat']]},
 {at:'3 ·',t:'tbars',cap:'Temperature reshapes the same scores',logits:[3,1.4,.7,.2],labels:['biryani','haleem','kebab','chai'],T:[0.3,1,2],foot:'Low T: one clear winner. High T: nearly a coin toss.'},
 {at:'5 ·',t:'bars',cap:'Trimming the tail (green = kept, grey = dropped)',cols:[{h:'top-k = 3',rows:[['biryani',55,'k'],['haleem',20,'k'],['kebab',12,'k'],['chai',8,'d'],['dum',5,'d']]},{h:'top-p = 0.9',rows:[['biryani',55,'k'],['haleem',20,'k'],['kebab',12,'k'],['chai',8,'k'],['dum',5,'d']]}],foot:'top-k always keeps 3. top-p keeps tokens until their total reaches 90%, here 4.'},
 {at:'6 ·',t:'cmp',cap:'Where the thinking happens',cols:[{h:'Normal model',s:[['Question',''],['Answer straight away','fast, cheaper']]},{h:'Reasoning model',s:[['Question',''],['Thinking tokens','hidden scratchpad, billed as output'],['Answer','better on multi-step problems']]}]},
 {at:'8 ·',t:'mindmap',cap:'Mind map: controlling output & reasoning',center:['Controlling Output','Sampling & Thinking'],branches:[
  {h:'1. Logits → Probs (Day 1)',items:['Raw scores per next token','Temperature scales logits','Softmax turns them to odds']},
  {h:'2. Temperature (T)',items:['T = 0: greedy, repeatable','T ≈ 0.7: balanced variety','T > 1: creative, risky']},
  {h:'3. Tail Trimming',items:['top-k: keep fixed k tokens','top-p: keep up to p% mass','Cuts absurd long-tail picks']},
  {h:'4. Reasoning Models',items:['Hidden thinking tokens first','Billed as output tokens','Great for math, code, logic']}
 ]},
 {at:'12 ·',t:'summary',cap:'Day 4 Conclusion: Controlling Output',sub:'Steer randomness with T, top-k, top-p, and reasoning',cards:[
  ['1. Temperature Reshapes Odds','Low T sharpens the winner (steady JSON/code); high T flattens odds for variety.'],
  ['2. Top-k vs. Top-p','top-k keeps a fixed count; top-p keeps enough tokens to reach p% probability mass.'],
  ['3. Order of Operations','Logits ÷ Temperature → Softmax → Trim (top-k/top-p) → Sample one token.'],
  ['4. Reasoning Models','Spend hidden thinking tokens before answering—higher accuracy, higher output cost.']
 ]}
],
d5:[
 {main:1,t:'flow',cap:'What the playground does',s:[['Prompt in','text + expected answer length'],['Estimate tokens','chars ÷ 4, or a real tokenizer'],['Pick model prices','from prices.json'],['Compute cost','in × price + out × price'],['Show result','CLI first, then an API']]},
 {at:'Part A',top:1,t:'flow',cap:'Your week 1 in one line',s:[['Day 1','an LLM predicts the next token'],['Day 2','tokens, window, cost, latency'],['Day 3','attention and Q, K, V'],['Day 4','temperature, top-k, top-p'],['Day 5','build: LLM playground']]},
 {at:'Memory hooks',t:'mindmap',cap:'Mind map: Week 1 + LLM Playground',center:['Week 1 Synthesis','LLM Playground'],branches:[
  {h:'1. Prediction (Days 1, 4)',items:['TTNLP autoregressive loop','Logits → T / top-p → sample','Likely ≠ true (always verify)']},
  {h:'2. Mechanics (Days 2, 3)',items:['Tokens & shared window','Q, K, V attention at O(n²)','TTFT vs. throughput']},
  {h:'3. Playground Core',items:['Estimate input/output tokens','Lookup prices.json per model','Compute exact USD cost']},
  {h:'4. Shipping Mindset',items:['Pure core logic first','CLI before web API','Tests prove edge cases']}
 ]},
 {at:'Spaced revision',t:'summary',cap:'Day 5 Conclusion: Week 1 + Project Start',sub:'From theory to a working token & cost calculator',cards:[
  ['1. Week 1 Foundations','Next-token loop, token budgets, Q/K/V attention, and sampling controls all connect.'],
  ['2. Pure Core First','Keep token estimation and cost math in a clean module independent of CLI or API.'],
  ['3. Config Over Hardcoding','Store model pricing in prices.json so new models do not require code rewrites.'],
  ['4. Next Step (Day 6)','Wrap the core in a FastAPI endpoint, add tests, polish README, and ship.']
 ]}
],
d6:[
 {main:1,t:'lanes',cap:'One core, two doors',rows:[[['Core logic','playground_core.py + prices.json']],[['CLI door','python playground.py'],['API door','FastAPI: POST /estimate']],[['Tests','pytest + TestClient'],['README + push + pin','what · demo · run']]]},
 {at:'The API in 20 lines',t:'flow',cap:'Life of one request',s:[['Client','POST /estimate {text, model}'],['Pydantic','validates the body'],['Lookup','prices.json[model] (404 if missing)'],['estimate_cost','tokens × price'],['Response','JSON with tokens and costs']]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: shipping the LLM Playground',center:['Ship Playground','CLI + API + Tests'],branches:[
  {h:'1. One Core, Two Doors',items:['playground_core.py (logic)','CLI for quick terminal runs','FastAPI POST /estimate']},
  {h:'2. Request Lifecycle',items:['Pydantic validates input','404 if model missing','Return tokens + USD cost']},
  {h:'3. Quality & Tests',items:['pytest on core functions','TestClient on API routes','Test missing/invalid inputs']},
  {h:'4. Portfolio Polish',items:['Clear README (what/demo/run)','Git tag & pin repo','3-line week 1 review']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 6 Conclusion: Playground Shipped',sub:'Clean architecture, tested API, and portfolio-ready repo',cards:[
  ['1. Shared Core Pattern','CLI and FastAPI both call the same pure core—zero duplicated business logic.'],
  ['2. Fail Fast on Bad Input','Pydantic catches bad shapes (422) and missing models return a clear 404.'],
  ['3. Automated Confidence','pytest + FastAPI TestClient verify both happy paths and error cases.'],
  ['4. Week 1 Complete','You built and shipped your first AI engineering tool; Week 2 tackles failures & APIs.']
 ]}
],
d7:[
 {main:1,t:'flow',cap:'How a confident wrong answer appears',s:[['Question','rare fact or obscure source'],['Predict likely words','pattern of a good answer'],['No fact check','nothing verifies the claim'],['Fluent, confident answer','tone is just style'],['Looks right, may be wrong','nobody warned you']]},
 {at:'3 ·',t:'cmp',cap:'Ungrounded vs grounded answers',cols:[{h:'Ungrounded',s:[['Question',''],['Model memory only','recalls patterns'],['Answer','may be invented']]},{h:'Grounded (RAG)',s:[['Question',''],['Retrieve sources','your documents'],['Model reads them','answers only from text'],['Answer + citation','you can check']]}]},
 {at:'5 ·',t:'chips',cap:'Six places LLMs slip',rows:[{l:'Give each one a test case',i:[['Facts'],['Citations'],['Maths'],['Stale news'],['Long input'],['Instructions']]}]},
 {at:'8 ·',t:'flow',cap:'The failure test set loop',s:[['Collect tricky prompts','6 categories, 10+ cases'],['Write pass rules','must and must-not words'],['Run the model','same settings every time'],['Score and log','pass rate by category'],['Change one thing','prompt, model or retrieval']],loop:'re-run the set and compare'},
 {at:'8 ·',t:'bars',cap:'What a report looks like (illustrative pass rate)',rows:[['Facts',70],['Citations',35],['Maths',55],['Stale',30],['Format',85]],foot:'The weakest category tells you what to fix first.'},
 {at:'7 ·',t:'mindmap',cap:'Mind map: where LLMs fail & how to test',center:['Where LLMs Fail','Hallucinations & Evals'],branches:[
  {h:'1. Why They Fail (Day 1)',items:['Trained for likely, not true','No built-in fact checker','Confident tone is just style']},
  {h:'2. 6 Failure Modes',items:['Facts & fake citations','Maths & stale cutoff news','Long-input & rule slips']},
  {h:'3. Grounding Fixes',items:['RAG: answer only from docs','Tools: calculator / live web','Require citations to check']},
  {h:'4. Failure Test Set',items:['10+ tricky cases, 6 types','Clear must / must-not rules','Change 1 thing & re-score']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 7 Conclusion: Catching Failures',sub:'Turn vague distrust into a repeatable failure test set',cards:[
  ['1. Confident ≠ Correct','Models predict likely continuations; fluent prose hides fabricated facts and citations.'],
  ['2. Six Common Traps','Watch facts, citations, arithmetic, stale knowledge, long-context misses, and format rules.'],
  ['3. Grounding Helps','Give the model retrieved docs (RAG) or tools rather than relying on raw weights.'],
  ['4. Measure Every Change','Keep a 10+ case failure set with pass rules and change one variable at a time.']
 ]}
],
d8:[
 {main:1,t:'flow',cap:'From raw text to a chat assistant',s:[['Pre-training','read huge text, predict the next token'],['Base model','knows a lot, only continues text'],['SFT','learn from prompt + good answer pairs'],['RLHF','learn which answers humans prefer'],['Chat assistant','follows instructions, hedges, refuses']]},
 {at:'3 ·',t:'lanes',cap:'Where a model can run',rows:[[['Closed API','provider runs it'],['Managed platform','in your cloud account'],['Open weights','you run it']],[['More convenience and less control  →  more control and more work']]]},
 {at:'4 ·',t:'chips',cap:'What each stage learns from',rows:[{l:'Pre-training reads',i:[['web pages'],['books'],['code'],['articles']]},{l:'SFT studies',i:[['prompt → good answer'],['thousands of pairs']]},{l:'RLHF compares',i:[['answer A beats B'],['humans rank answers']]}]},
 {at:'5 ·',t:'flow',cap:'How to choose a model',s:[['Define the task','inputs, outputs, must-haves'],['Shortlist','leaderboards + your limits'],['Test on your examples','10 to 30 real cases'],['Compare','quality · speed · cost'],['Decide and pin','exact version, re-test on change']],loop:'re-run your examples when the model changes'},
 {at:'5 ·',t:'bars',cap:'Same 20 examples, three models (illustrative quality)',rows:[['Model A',90],['Model B',75],['Model C',55]],foot:'Quality is one column. Add speed and cost before you decide.'},
 {at:'7 ·',t:'mindmap',cap:'Mind map: training stages & model choice',center:['Choosing a Model','Training & Trade-offs'],branches:[
  {h:'1. 3 Training Stages',items:['Pre-training → raw base','SFT → instruction following','RLHF → human preferences']},
  {h:'2. Hosting Options',items:['Closed API: fastest start','Managed cloud: data control','Open weights: full control']},
  {h:'3. Selection Matrix',items:['Quality on YOUR examples','Latency (TTFT & tok/s)','Cost per call (Day 2)']},
  {h:'4. Production Habit',items:['Pin exact model version','Re-run Day 7 evals on swap','Small model if it passes']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 8 Conclusion: Choosing a Model',sub:'How training shapes behavior and how to pick with data',cards:[
  ['1. Base → SFT → RLHF','Pre-training builds knowledge; SFT teaches Q&A; RLHF aligns style and safety.'],
  ['2. Convenience vs. Control','Closed APIs ship fastest; managed clouds and open weights trade ops work for control.'],
  ['3. No Universal Best Model','Test 2–3 candidates on 10–30 of your own cases across quality, speed, and cost.'],
  ['4. Pin & Re-Test','Always pin exact model versions and re-run your test set before upgrading.']
 ]}
],
d9:[
 {main:1,t:'flow',cap:'One API call, start to finish',s:[['Build the messages','system + history + new user message'],['Send the call','key + model name + settings'],['Model reads the list','no memory from earlier calls'],['Read the response','text + token usage + stop reason'],['Append the reply','ready for the next turn']],loop:'next turn: resend everything'},
 {at:'3 ·',t:'lanes',cap:'Who writes which message',rows:[[['System','rules, written by you'],['User','the person’s words'],['Assistant','the model’s earlier replies']],[['All sent as one list, in full, on every call']]]},
 {at:'4 ·',t:'bars',cap:'Why long chats get pricier: input tokens per turn (illustrative)',rows:[['Turn 1',300],['Turn 2',650],['Turn 3',1000],['Turn 4',1350],['Turn 5',1700]],max:1700,unit:' tok',foot:'The history is resent and billed on every call, so the input keeps growing.'},
 {at:'5 ·',t:'cmp',cap:'The same question, two ways to send it',cols:[{h:'Last message only',s:[['Messages sent','system + “What is my name?”'],['Model sees one question','no earlier turns'],['Reply','“I don’t know your name”']]},{h:'Full history',s:[['Messages sent','system + every earlier turn'],['Model sees the whole chat','“My name is Vikas” is in it'],['Reply','“Your name is Vikas”']]}]},
 {at:'5 ·',t:'seg',cap:'Where one call’s money goes (illustrative: $0.0012 in total)',s:[['input: 85 tokens at $3 per million','$0.0003',0.255,'c2'],['output: 62 tokens at $15 per million','$0.0009',0.93,'c3']]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: LLM API basics & stateless chat',center:['LLM API Basics','Messages & Roles'],branches:[
  {h:'1. Stateless Server',items:['Model stores zero memory','Resend history every call','Input cost grows per turn']},
  {h:'2. Three Roles',items:['system: rules & persona','user: human inputs','assistant: prior replies']},
  {h:'3. Response Object',items:['Text content','Token usage (in / out)','Stop reason (stop vs length)']},
  {h:'4. Context Hygiene (Day 2)',items:['Trim or summarize old turns','Never exceed window limit','Keep system prompt stable']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 9 Conclusion: LLM API Basics',sub:'Stateless messages in, reply + usage + stop reason out',cards:[
  ['1. Stateless by Design','The API forgets between calls; your app manages and resends the message list.'],
  ['2. Three Message Roles','Keep rules in system, human prompts in user, and previous model turns in assistant.'],
  ['3. Read the Full Response','Always inspect usage (input/output tokens) and stop_reason, not just the text.'],
  ['4. Trim History Early','Growing chat lists inflate token bills and eventually hit the context window limit.']
 ]}
],
d10:[
 {main:1,t:'flow',cap:'From schema to a decision',s:[['Define the schema','fields, types, required, allowed values'],['Ask for that shape','structured-output call'],['Parse the reply','text becomes your Pydantic object'],['Validate','type, range, allowed values'],['Decide','use it, retry with the error, or reject']],loop:'failed? send the error back (cap the tries)'},
 {at:'3 ·',t:'cmp',cap:'Asking politely vs asking with a schema',cols:[{h:'JSON in the prompt',s:[['Prompt','“please reply in JSON”'],['Reply','maybe extra words or a missing field'],['Your code','crashes some of the time']]},{h:'Structured output',s:[['Schema','amount > 0, category from a list'],['Reply','parsed into the schema'],['Your code','typed data, or a clear error']]}]},
 {at:'4 ·',t:'chips',cap:'What a schema pins down',rows:[{l:'Fields',i:[['merchant: text'],['paid_on: date'],['amount: number > 0']]},{l:'Allowed values',i:[['food'],['travel'],['shopping'],['other']]},{l:'Nesting',i:[['items: a list'],['each: name + price']]}]},
 {at:'5 ·',t:'seg',cap:'Ten receipts through a schema (illustrative)',s:[['valid and correct','6',6,'c3'],['valid but wrong','2',2,'c4'],['failed validation','2',2,'c5']]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: structured output with Pydantic',center:['Structured Output','Schemas & Validation'],branches:[
  {h:'1. Why Schemas Beat Prose',items:['JSON in prompt still breaks','Schema locks fields & types','Downstream code stays safe']},
  {h:'2. Pydantic Checks',items:['Required fields & types','Ranges (e.g. amount > 0)','Literal / Enum allowed values']},
  {h:'3. Valid ≠ Correct',items:['Right shape can be wrong data','840 vs 480 passes schema','Still need accuracy evals']},
  {h:'4. Retry Loop',items:['Parse → validate → decide','Send error back on failure','Cap retries (max 2–3)']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 10 Conclusion: Structured Output',sub:'Pin the shape with Pydantic, validate values, cap retries',cards:[
  ['1. Enforce Shape at the API','Use structured output schemas instead of hoping "reply in JSON" works every time.'],
  ['2. Validate Values & Enums','Pydantic checks types, positive ranges, date formats, and allowed category lists.'],
  ['3. Valid Is Not Correct','A schema proves the shape is right—not that the extracted numbers match the source.'],
  ['4. Bounded Error Retries','Feed validation errors back to the model, but always cap retries to control cost.']
 ]}
],
d11:[
 {main:1,t:'flow',cap:'The tool-calling loop',s:[['User asks','the model also sees your tool list'],['Model asks for a tool','name + inputs + an ID'],['Your code runs it','validate the inputs first'],['Send the result back','with the same ID'],['Model gives the answer','written from the tool result']],loop:'another tool needed? repeat steps 2 to 4'},
 {at:'3 ·',t:'lanes',cap:'Who does what',rows:[[['Model','picks the tool and fills the inputs']],[['Your code','validates, runs the tool, returns the result']],[['Model','reads the result and writes the answer']]]},
 {at:'4 ·',t:'chips',cap:'What travels in each direction',rows:[{l:'Model’s request',i:[['tool name'],['inputs'],['call id']]},{l:'Your reply',i:[['same call id'],['result or error']]},{l:'Tool definition',i:[['name'],['description'],['typed inputs']]}]},
 {at:'5 ·',t:'cmp',cap:'Two ways to design the same tool',cols:[{h:'Clear design',s:[['Name','convert_currency'],['Inputs','amount, from, to'],['Description','says when to use it']]},{h:'Vague design',s:[['Name','do_stuff'],['Inputs','one big text field'],['Description','“helps with things”']]}]},
 {at:'5 ·',t:'seg',cap:'One tool question, where the time goes (illustrative: 2.5 s)',s:[['model call 1: decide and ask','0.8 s',0.8,'c1'],['your tool runs','0.3 s',0.3,'c3'],['model call 2: write the answer','1.4 s',1.4,'c4']]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: tool calling by hand',center:['Tool Calling','Request → Act → Return'],branches:[
  {h:'1. Who Does What',items:['Model chooses tool & args','Your code validates & runs','Model reads result & replies']},
  {h:'2. Wire Protocol',items:['Tool call has name, args, id','Return result with same id','Errors go back cleanly too']},
  {h:'3. Tool Design (Day 10)',items:['Clear verb_noun names','Typed, narrow parameters','Explicit when-to-use doc']},
  {h:'4. Safety & Loops',items:['Never trust raw args blindly','Cap max tool-loop steps','Expect 2+ model calls/turn']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 11 Conclusion: Tool Calling by Hand',sub:'The model asks, your code validates & runs, then returns the result',cards:[
  ['1. Two-Step Dance','Models never execute code directly—they emit a structured tool request with a call ID.'],
  ['2. Validate Before Running','Check types, bounds, and permissions on tool arguments in your own code first.'],
  ['3. Design Tools for LLMs','Clear names, typed schemas, and crisp descriptions prevent wrong-tool picks.'],
  ['4. Cap the Loop','Multi-step tool loops multiply latency and tokens—always enforce a max-iteration cap.']
 ]}
],
d12:[
 {main:1,t:'flow',cap:'Receipt in, checked data out',s:[['Messy text in','a receipt, in any style'],['Ask for the schema','structured-output call'],['Validate','type, range, allowed values'],['Retry with the error','only if invalid, max 2 tries'],['Return the result','clean data, or a clear error']],loop:'valid? stop. invalid? send the error back'},
 {at:'Part A',top:1,t:'flow',cap:'Your week 2 in one line',s:[['Day 7','where LLMs fail, and how to test it'],['Day 8','choosing a model: pre-training, SFT, RLHF'],['Day 9','API calls: messages, roles, usage'],['Day 10','structured output and validation'],['Day 11','tools: the model asks, your code acts']]},
 {at:'Build steps',t:'seg',cap:'Where the session goes (about 2 hours 20)',s:[['setup, README and commits','25 min',25,'c1'],['schema and the extract loop','45 min',45,'c2'],['fake-model tests','25 min',25,'c3'],['real model and the eval set','45 min',45,'c4']]},
 {at:'Repo layout',t:'cmp',cap:'Two kinds of ask',cols:[{h:'Fake model (tests)',s:[['Scripted replies','good, bad, bad then good'],['Free and instant','no key needed'],['Proves the loop','retry and give-up paths']]},{h:'Real model (run)',s:[['Real replies','messy and surprising'],['Costs tokens and time','needs a key'],['Shows real accuracy','measured on 10 receipts']]}]},
 {at:'Memory hooks',t:'mindmap',cap:'Mind map: Week 2 + Structured Extraction',center:['Week 2 Synthesis','Receipt Extractor'],branches:[
  {h:'1. APIs & Failures (Days 7–9)',items:['6 failure modes & test sets','Base/SFT/RLHF model choice','Stateless messages & usage']},
  {h:'2. Extraction Loop (Day 10)',items:['Pydantic Receipt schema','Retry with validation error','Stop on valid or max tries']},
  {h:'3. Tool & Testability',items:['Fake model for unit tests','Test good, bad, retry paths','Zero API cost in CI']},
  {h:'4. Real-World Eval',items:['10 messy receipt fixtures','Track valid vs. correct','Ship v0.1 next (Day 13)']}
 ]},
 {at:'Spaced revision',t:'summary',cap:'Day 12 Conclusion: Extraction Project',sub:'Combining Week 2 APIs, schemas, and fake-model testing',cards:[
  ['1. Extract-Validate-Retry','Wrap structured LLM calls in a bounded retry loop that feeds Pydantic errors back.'],
  ['2. Test with a Fake Model','Inject a scripted fake client to test retries and give-ups instantly with zero token cost.'],
  ['3. Separate Valid & Correct','Passing Pydantic is step one; grading against real expected receipt fields is step two.'],
  ['4. Next Step (Day 13)','Run on 10 messy receipts, fix the #1 failure category, add a CLI, and ship v0.1.']
 ]}
],
d13:[
 {main:1,t:'flow',cap:'The measure and improve loop',s:[['Run the eval set','10 messy receipts, real model'],['Score each one','correct, valid but wrong, or failed'],['Group the failures','dates, amounts, categories, other'],['Change one thing','prompt, schema note or a pre-clean step'],['Re-run and compare','better than the baseline? ship it']],loop:'not better? undo it and try one other change'},
 {at:'4 ·',t:'seg',cap:'Where the session goes (about 2 hours 25)',s:[['run and score the receipts','35 min',35,'c1'],['fix one thing and re-run','30 min',30,'c2'],['CLI','20 min',20,'c3'],['README, tag and pin','30 min',30,'c4'],['Month 1 recap','30 min',30,'c5']]},
 {at:'The eval loop',t:'bars',cap:'Failures by type in one run (illustrative)',rows:[['Dates',4],['Amounts',2],['Category',1],['Other',1]],max:4,unit:' failed',foot:'Fix the tallest bar first.'},
 {at:'5 ·',t:'cmp',cap:'One change, measured',cols:[{h:'Run 1 (baseline)',s:[['Valid','8 of 10'],['Correct','5 of 10'],['Biggest failure','dates read as month/day']]},{h:'Run 2 (one change)',s:[['Valid','9 of 10'],['Correct','7 of 10'],['Biggest failure','amounts with commas']]}]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: measure, fix & ship v0.1',center:['Measure & Ship','Eval-Driven Fixes'],branches:[
  {h:'1. Baseline Eval Run',items:['Run 10 messy receipts','Score valid vs. exact match','Log failures by category']},
  {h:'2. Fix Tallest Bar',items:['Dates, amounts, or category','Change ONE thing at a time','Re-run & compare to baseline']},
  {h:'3. CLI & Packaging',items:['Clean CLI entry point','Clear README & examples','Tag v0.1 & pin repo']},
  {h:'4. Month 1 Review',items:['Days 1–13 foundations','2 shipped projects','Ready for prod & prompting']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 13 Conclusion: Shipped v0.1',sub:'Measure baseline, fix the biggest failure, verify, and ship',cards:[
  ['1. Baseline Before Fixing','Never guess what is broken—run your eval set first and group failures by type.'],
  ['2. One Change at a Time','Change one prompt note or pre-clean rule, then re-run to prove it actually improved.'],
  ['3. Ship Clean v0.1','Package the tested core behind a simple CLI with a clear README and git tag.'],
  ['4. Week 2 Complete','You now have 2 shipped AI tools and a repeatable eval loop for every future project.']
 ]}
],
d14:[
 {main:1,t:'flow',cap:'Life of a request that can fail',s:[['Send with a timeout','never wait forever'],['Stream the answer','show pieces, keep them all'],['If it fails, classify it','temporary or permanent?'],['Wait, then retry','longer each time, capped'],['Succeed or say so clearly','a message, not a stack trace']],loop:'temporary error: wait and retry (max 3)'},
 {at:'3 ·',t:'lanes',cap:'Which errors deserve a retry',rows:[[['Temporary: retry','429 · 500 · 503 · timeout'],['Permanent: fail fast','401 bad key · 400 bad request']],[['Answer failed validation: retry with the error (Day 10)']]]},
 {at:'4 ·',t:'cmp',cap:'Same total time, different feel',cols:[{h:'No streaming',s:[['User asks',''],['Blank screen','about 10 s of waiting'],['Whole answer appears','all at once']]},{h:'Streaming',s:[['User asks',''],['First words appear','after about 1 s'],['Words keep arriving','done at the same 10 s']]}]},
 {at:'5 ·',t:'bars',cap:'Backoff: each wait is longer (illustrative)',rows:[['Retry 1',1],['Retry 2',2],['Retry 3',4],['Retry 4',8]],max:8,unit:' s',foot:'Add a small random jitter to every wait. Most apps stop after 3 or 4 retries.'},
 {at:'5 ·',t:'bars',cap:'Time for 200 requests, relative (illustrative)',rows:[['1 at once',100],['5 at once',22],['20 at once',8]],foot:'20 at once may be faster, but it invites 429s. Cap the number in flight.'},
 {at:'7 ·',t:'mindmap',cap:'Mind map: streaming, async & retries',center:['Prod Reliability','Stream, Async, Retry'],branches:[
  {h:'1. Streaming (UX)',items:['Show tokens as they arrive','Lowers perceived wait (TTFT)','Collect chunks into full text']},
  {h:'2. Classify Errors',items:['Retry: 429, 500, 503, timeout','Fail fast: 400, 401, 403','Always set request timeouts']},
  {h:'3. Backoff + Jitter',items:['Exponential wait: 1s, 2s, 4s','Add random jitter (no herds)','Cap retries (max 3–4)']},
  {h:'4. Bounded Async',items:['Run batches concurrently','Use Semaphore to cap in-flight','Prevent self-inflicted 429s']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 14 Conclusion: Production Habits',sub:'Fast UX with streaming, safe resilience with retries & semaphores',cards:[
  ['1. Stream for Perceived Speed','Streaming does not shrink total time, but showing words in ~1s transforms user feel.'],
  ['2. Retry Only Transient Errors','Retry 429/5xx/timeouts with exponential backoff + jitter; fail fast on 400/401.'],
  ['3. Cap Concurrency','Use async with a semaphore so batch jobs run fast without triggering rate-limit storms.'],
  ['4. Never Wait Forever','Every network call needs an explicit timeout and a clean user-facing fallback message.']
 ]}
],
d15:[
 {main:1,t:'flow',cap:'Where each part goes in a prompt',s:[['System rules','stable: role and constraints'],['Context','long documents first, each labelled'],['Instruction','what to do with them'],['Input','the text to work on, in delimiters'],['Output format','what the answer looks like']]},
 {at:'3 ·',t:'cmp',cap:'One blob against a structured prompt',cols:[{h:'One long paragraph',s:[['Everything mixed','task, background and data'],['Model guesses','what is a command'],['Answers vary','and can be hijacked']]},{h:'Four pillars + delimiters',s:[['Parts are labelled','instruction, context, input, format'],['Data sits in tags','marked as material'],['Answers are steady','easy to test']]}]},
 {at:'4 ·',t:'chips',cap:'The parts of a prompt',rows:[{l:'Four pillars',i:[['instruction'],['context'],['input'],['output format']]},{l:'Two extras',i:[['constraints'],['examples (Day 16)']]},{l:'Delimiter styles',i:[['triple quotes'],['XML-style tags'],['headings']]}]},
 {at:'5 ·',t:'lanes',cap:'Which message holds what',rows:[[['System message','stable rules: role, limits, what never to do']],[['User message','context, task, the input in delimiters, the format']]]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: prompt templates & 4 pillars',center:['Prompt Templates','4 Pillars & Delimiters'],branches:[
  {h:'1. Four Pillars (ICDO)',items:['Instruction: what to do','Context: what to know (first)','Input: material to work on','Output format: exact shape']},
  {h:'2. Two Extras',items:['Constraints: limits & rules','Examples: shots (Day 16)']},
  {h:'3. Delimiters (LST)',items:['Label & wrap untrusted text','Triple quotes or XML tags','Reduces prompt injection']},
  {h:'4. Reusable Templates',items:['Fixed layout + placeholders','Escape literal {{ and }}','Version & test like code']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 15 Conclusion: Prompt Templates',sub:'Structured prompts, safe delimiters, and versioned templates',cards:[
  ['1. Four Pillars (ICDO)','Always separate Instruction, Context, Input, and Output format (+ Constraints & Examples).'],
  ['2. Long Docs First','Place long context documents before the question/instruction and label each source.'],
  ['3. Delimiters Isolate Data','Wrap user text in tags and tell the model it is data to read, not commands to obey.'],
  ['4. Template Everything','Use placeholders (and doubled {{ }} for literal JSON) so prompts can be tested and versioned.']
 ]}
],
d16:[
 {main:1,t:'flow',cap:'Prompting escalation ladder',s:[['Try zero-shot first','clear instruction + format, 0 examples'],['Format or tone drifting?','add 2–5 balanced few-shot examples'],['Logic or math failing?','ask for step-by-step CoT before answer'],['Separate working & answer','put final field last (or in JSON)'],['Measure cost vs. accuracy','keep the simplest rung that passes']]},
 {at:'3 ·',t:'cmp',cap:'Zero-shot vs. few-shot vs. CoT',cols:[{h:'Zero-shot',s:[['0 examples','lowest input tokens'],['Direct answer','lowest latency'],['Best for','common, clear tasks']]},{h:'Few-shot (2–5)',s:[['Balanced shots','teaches format & edge cases'],['Short answer','fast output'],['Watch out for','label & recency bias']]},{h:'Chain-of-Thought',s:[['Step-by-step','scratchpad before answer'],['More output tokens','higher cost & latency'],['Best for','multi-step logic & math']]}]},
 {at:'4 ·',t:'bars',cap:'Illustrative token cost per call',rows:[['Zero-shot',40],['Few-shot (3)',97],['CoT (in+out)',148]],max:160,unit:' tok',foot:'Output tokens (CoT) usually cost 3–5× more per token than input tokens (few-shot).'},
 {at:'7 ·',t:'mindmap',cap:'Mind map: zero-shot, few-shot & CoT',center:['Prompting Ladder','Zero → Few → CoT'],branches:[
  {h:'1. Zero-Shot (Baseline)',items:['0 examples, ICDO only (Day 15)','Lowest tokens & latency','Default for common tasks']},
  {h:'2. Few-Shot (2–5 shots)',items:['Teaches format & edge cases','Balance labels & order','Cheaper than CoT output']},
  {h:'3. Chain-of-Thought',items:['Step-by-step scratchpad','Put final answer LAST','Best for math & multi-step']},
  {h:'4. Cost & Trade-offs',items:['Output costs 3–5× input','Skip CoT on trivial tasks','Test & keep simplest rung']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 16 Conclusion: Prompting Ladder',sub:'Climb only as high as your accuracy evals require',cards:[
  ['1. Start with Zero-Shot','A clean 4-pillar prompt with zero examples is your fastest, cheapest baseline.'],
  ['2. Pin Style with Few-Shot','Add 2–5 balanced, diverse examples when format, tone, or edge cases drift.'],
  ['3. Reason Out Loud with CoT','Ask for step-by-step thinking before the final answer on multi-step logic or math.'],
  ['4. Pay Only What You Need','Output tokens cost 3–5x input—measure accuracy vs. cost and keep the simplest rung.']
 ]}
],
d17:[
 {main:1,t:'flow',cap:'Debugging a failing prompt systematically',s:[['Capture failing case','save exact input + bad output'],['Name the gap','missing rule, format, or bad shot?'],['Edit ONE line','tighten rule or add UNKNOWN fallback'],['Re-run mini-eval','check old passes did not break'],['Keep or revert','version prompts in Git like code']]},
 {at:'3 ·',t:'cmp',cap:'Fluff persona vs. concrete system rules',cols:[{h:'Fluff persona',s:[['“You are a 10x genius”','vague adjectives'],['No length or fallback','model guesses when unsure'],['Hard to debug','no clear rule to fix']]},{h:'Concrete rules',s:[['“2 sentences max”','clear output constraint'],['“If missing → UNKNOWN”','explicit fallback rule'],['Easy to test','one rule = one test']]}]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: system prompts & debugging',center:['System Prompts','Personas & Debugging'],branches:[
  {h:'1. Standing Contract',items:['Role, tone & length rules','Explicit UNKNOWN fallback','Separate from user data (Day 15)']},
  {h:'2. Useful Personas',items:['Concrete constraints win','Skip “10x genius” fluff','Say what TO do, not don’ts']},
  {h:'3. Systematic Debugging',items:['Reproduce on failing case','Edit ONE line at a time','Re-run full regression set']},
  {h:'4. Version Control',items:['Diff prompts in Git','Track v1.0 → v1.1 changes','Roll back regressions fast']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 17 Conclusion: System Prompts',sub:'Standing rules, concrete constraints, and one-line debugging',cards:[
  ['1. System = Standing Rules','Put role, tone, length limits, and UNKNOWN fallbacks in the system message.'],
  ['2. Concrete Beats Fluff','Specify exact behavior (“2 sentences, cite ID”) instead of vague praise.'],
  ['3. Edit One Line at a Time','Re-run your existing passing cases after every edit to catch regressions.'],
  ['4. Version Like Code','Keep prompts in Git so you can diff and roll back changes cleanly.']
 ]}
],
d18:[
 {main:1,t:'flow',cap:'Layered guardrails around an LLM call',s:[['Input guardrail','length, PII, obvious abuse check'],['Delimit untrusted text','wrap docs & input as data'],['Least-privilege tools','allowlist + human gate on writes'],['Output guardrail','schema, secret leak, policy check'],['Log & eval','track attack blocks & false positives']]},
 {at:'3 ·',t:'lanes',cap:'Direct vs. indirect prompt injection',rows:[[['Direct injection','user types “ignore rules” in chat'],['Indirect injection','hidden command inside PDF / web / email']],[['Defense in depth: delimiters + output checks + tool approval gates']]]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: prompt injection & guardrails',center:['Guardrails','Injection Defense'],branches:[
  {h:'1. Attack Vectors',items:['Direct: hostile user prompt','Indirect: poisoned PDF / web','Can extract prompt secrets']},
  {h:'2. Layered Defense',items:['Delimiters mark data (Day 15)','Input/output schema checks','No secrets in prompts ever']},
  {h:'3. Tool Blast Radius',items:['Least-privilege permissions','Human approval on writes','Strict argument validation']},
  {h:'4. Guardrail Evals',items:['Measure attacks blocked','Measure false positives too','Balance safety & usability']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 18 Conclusion: Guardrails',sub:'Assume untrusted text can lie; limit blast radius in code',cards:[
  ['1. Two Injection Paths','Watch both direct user attacks and indirect commands inside retrieved docs.'],
  ['2. Delimiters Aren’t Enough','Pair XML/tag delimiters with deterministic input, schema, and output checks.'],
  ['3. Least-Privilege Tools','Never give an LLM unguarded write/delete access; require confirmation gates.'],
  ['4. Track False Positives','Always test benign customer prompts alongside attacks so you don’t block real users.']
 ]}
],
d19:[
 {main:1,t:'flow',cap:'Prompt eval & guardrail runner',s:[['Render template','system rules + delimited user input'],['Input guardrail','block oversized or unsafe input'],['Call model','fake in tests; bounded retry in prod'],['Output guardrail','check format & zero secret leaks'],['Score normal + attacks','report accuracy & block rate separately']]},
 {at:'Part A',top:1,t:'flow',cap:'Your Week 3 in one line',s:[['Day 14','streaming, async, retries & 429s'],['Day 15','4 pillars, delimiters & templates'],['Day 16','zero-shot, few-shot & CoT'],['Day 17','system prompts & debugging'],['Day 18','prompt injection & guardrails']]},
 {at:'Memory hooks',t:'mindmap',cap:'Mind map: Week 3 + Prompt Eval Runner',center:['Week 3 Synthesis','Prompt Eval Runner'],branches:[
  {h:'1. Prompting (Days 15–17)',items:['ICDO 4 pillars & templates','ZFC zero → few → CoT ladder','BONE system prompt rules']},
  {h:'2. Safety & Prod (Days 14, 18)',items:['DILL layered guardrails','Streaming + bounded retries','Semaphore concurrency cap']},
  {h:'3. Eval Harness Core',items:['Versioned prompt files','Separate normal & attack sets','Fake model for free CI tests']},
  {h:'4. Baseline & Next',items:['Log initial pass/block rates','Compare variants tomorrow (Day 20)','Ship clean CLI + README']}
 ]},
 {at:'Spaced revision',t:'summary',cap:'Day 19 Conclusion: Project 2 Started',sub:'Testing templates, guardrails, and accuracy in one clean runner',cards:[
  ['1. Module 3 Unified','Templates, ZFC prompting, system rules, and guardrails come together in one tool.'],
  ['2. Separate Your Metrics','Grade normal accuracy and attack safety separately so neither hides failures.'],
  ['3. Fake Model First','Test template rendering and scoring math locally at zero token cost.'],
  ['4. Next Step (Day 20)','Compare Variant A vs. B on real cases, add a CLI report, and ship v0.1.']
 ]}
],
d20:[
 {main:1,t:'flow',cap:'Comparing prompt variants & shipping v0.1',s:[['Run Variant A (baseline)','save normal + attack pass rates'],['Run Variant B (one edit)','same dataset, temperature=0'],['Diff the scores','did normal & attack hold or rise?'],['Add CLI + README table','one command prints comparison'],['Tag v0.1 & ship','push, pin, and note next steps']]},
 {at:'4 ·',t:'bars',cap:'Illustrative A/B comparison (normal vs. attack %)',cols:[{h:'Variant A (zero-shot)',rows:[['Normal',80],['Attack',80]]},{h:'Variant B (few-shot+guard)',rows:[['Normal',90,'k'],['Attack',100,'k']]}],foot:'Promote B only when neither metric regresses and at least one improves.'},
 {at:'7 ·',t:'mindmap',cap:'Mind map: A/B evals & shipping v0.1',center:['Ship Project 2','A/B & Regression Gate'],branches:[
  {h:'1. Controlled A/B',items:['Same dataset for A and B','Same temperature=0 & model','Change one thing at a time']},
  {h:'2. Regression Gate',items:['Reject if ANY metric drops','Safety drop blocks promotion','Keep baseline on ties']},
  {h:'3. Portfolio Packaging',items:['One-command CLI diff report','README with baseline table','pytest + git tag v0.1']},
  {h:'4. Week 4 Ahead',items:['Embeddings & vector similarity','Chunking & vector DBs','RAG pipelines & RAG evals']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 20 Conclusion: Project 2 Shipped',sub:'Data-driven prompt iteration with a regression gate',cards:[
  ['1. No More Vibes','Compare Variant A and B on the exact same eval set at temperature 0.'],
  ['2. Non-Regression Gate','Block any prompt edit that trades safety or core accuracy for minor gains.'],
  ['3. Measured README','Real before/after tables in your README prove engineering rigor.'],
  ['4. Week 3 Complete','Next up: Module 4 (Embeddings, Vector Databases, and RAG).']
 ]}
],
d21:[
 {main:1,t:'flow',cap:'Semantic search with embeddings',s:[['Embed documents once','each chunk → float vector'],['Embed user query','must use the same model'],['Score cosine similarity','dot(q, d) ÷ (‖q‖ · ‖d‖)'],['Sort highest first','pick top-k closest chunks'],['Pass to LLM prompt','grounded answer with citations']]},
 {at:'3 ·',t:'cmp',cap:'Keyword search vs. semantic embeddings',cols:[{h:'Keyword only',s:[['Matches exact words','misses synonyms'],['“money back” ≠ “refund”','zero hits'],['Great for SKUs','ERR-4092 matches fast']]},{h:'Embeddings',s:[['Matches meaning','synonyms sit close'],['“money back” ≈ “refund”','high cosine score'],['Misses rare IDs','needs hybrid (Day 23)']]}]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: embeddings & cosine similarity',center:['Embeddings','Vector Similarity'],branches:[
  {h:'1. Semantic Space',items:['Text → dense float vector','Similar meanings sit close','Same model for docs & query']},
  {h:'2. Cosine Similarity',items:['Measures angle (−1 to +1)','Ignores chunk length','Normalized = dot product']},
  {h:'3. Bi-Encoder Speed',items:['Pre-compute doc vectors','Embed query once at runtime','Fast even on 1M chunks']},
  {h:'4. Known Limits',items:['Misses exact SKUs / codes','Chunk long PDFs first','Pair with BM25 (Day 23)']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 21 Conclusion: Embeddings',sub:'Semantic coordinates, cosine angles, and consistent models',cards:[
  ['1. Meaning as Coordinates','Embeddings map text into vectors where synonyms sit close together.'],
  ['2. Cosine Measures Angle','Comparing vector direction ignores length differences between queries and docs.'],
  ['3. Never Mix Models','Docs and queries must always use the exact same embedding model.'],
  ['4. Pair with Keywords','Embeddings miss exact error codes/SKUs—hybrid search solves this next.']
 ]}
],
d22:[
 {main:1,t:'flow',cap:'Chunking & metadata pipeline',s:[['Raw document','PDF, Markdown, or HTML'],['Split on boundaries','headings → paragraphs → sentences'],['Add 10–15% overlap','keep boundary facts intact'],['Attach metadata','tenant_id, doc_id, page, date'],['Pre-filter + embed','enforces permissions & citations']]},
 {at:'3 ·',t:'cmp',cap:'Fixed slicing vs. recursive + overlap',cols:[{h:'Fixed char slice',s:[['Cuts at exact N chars','breaks mid-sentence'],['Zero overlap','splits facts across chunks'],['Post-filter later','risks 0-result queries']]},{h:'Recursive + overlap',s:[['Paragraphs → sentences','clean readable chunks'],['10–15% overlap','boundary facts survive'],['Pre-filter metadata','safe multi-tenant isolation']]}]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: chunking & metadata filtering',center:['Chunking','& Metadata Filter'],branches:[
  {h:'1. Chunk Size Trade-off',items:['Too big: diluted vector','Too small: lost context','Sweet spot: ~300–800 tok']},
  {h:'2. Recursive + Overlap',items:['Split on \\n\\n, \\n, . , space','10–15% overlap at edges','Keeps rules intact']},
  {h:'3. Metadata Fields',items:['tenant_id / role (security)','doc_id & page (citations)','updated_at (freshness)']},
  {h:'4. Pre-Filter Always',items:['Filter BEFORE top-k rank','Post-filtering gives 0 hits','Never trust prompt to filter']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 22 Conclusion: Chunking & Metadata',sub:'Clean boundaries, overlap, and safe multi-tenant pre-filtering',cards:[
  ['1. Right-Sized Chunks','Target ~300–800 tokens so each vector stays focused without losing context.'],
  ['2. Recursive + Overlap','Split on natural paragraph/sentence breaks with 10–15% overlap.'],
  ['3. Metadata for Citations','Store doc_id, page, and date so every answer links back to a source.'],
  ['4. Pre-Filter for Security','Filter by tenant_id inside the vector search—never post-filter or rely on prompts.']
 ]}
],
d23:[
 {main:1,t:'flow',cap:'Hybrid search with HNSW, BM25 & RRF',s:[['User query arrives','apply metadata pre-filter first'],['Dense search (HNSW)','top-k by semantic meaning'],['Sparse search (BM25)','top-k by exact words & IDs'],['Fuse with RRF','score += 1 / (60 + rank)'],['Return top-k','ready for reranking (Day 24)']]},
 {at:'3 ·',t:'lanes',cap:'How hybrid retrieval merges two worlds',rows:[[['Dense (HNSW)','synonyms & paraphrasing'],['Sparse (BM25)','exact SKUs, codes & names']],[['RRF Rank Fusion: 1 / (60 + rank) — scale-free combination']],[['Top-K candidates passed to Reranker']]]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: vector DBs & hybrid search',center:['Vector DBs','& Hybrid Search'],branches:[
  {h:'1. ANN & HNSW',items:['Layered shortcut graph','~99% recall, 50× faster','Avoids O(n) brute-force']},
  {h:'2. Hybrid Retrieval',items:['Dense: semantic meaning','BM25: exact codes & names','Covers both blind spots']},
  {h:'3. RRF Fusion',items:['score += 1 / (60 + rank)','No raw score mismatch','Rewards dual matches']},
  {h:'4. DB Choice',items:['pgvector: fits Postgres apps','Qdrant/Chroma: vector-first','Filter metadata pre-search']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 23 Conclusion: Hybrid Search',sub:'Fast HNSW indexes plus BM25 fused cleanly with RRF',cards:[
  ['1. HNSW Speed','Layered proximity graphs search millions of vectors in milliseconds.'],
  ['2. Hybrid Beats Dense-Only','Dense vectors handle meaning; BM25 catches exact SKUs, names, and codes.'],
  ['3. Scale-Free RRF','Reciprocal Rank Fusion merges lists by rank (1 / (60 + r)), not raw scores.'],
  ['4. Pragmatic DB Choice','Use pgvector if you already run Postgres; dedicated vector DBs for massive scale.']
 ]}
],
d24:[
 {main:1,t:'flow',cap:'Two-stage RAG pipeline',s:[['Hybrid retrieve (top 30)','pre-filtered dense + BM25 + RRF'],['Cross-encoder rerank','score (query, chunk) → top 5'],['Assemble prompt','<doc id="..."> tags + UNKNOWN rule'],['Generate with citations','temperature=0 · cite [doc_id]'],['Verify citations','confirm cited IDs exist in top 5']]},
 {at:'3 ·',t:'cmp',cap:'Bi-encoder vs. cross-encoder',cols:[{h:'Stage 1: Bi-encoder',s:[['Encodes docs offline','pre-computed vectors'],['Fast dot product','scans millions in ms'],['Coarse shortlist','top 30 candidates']]},{h:'Stage 2: Cross-encoder',s:[['Reads [query + chunk]','full cross-attention'],['Much higher precision','slower per pair'],['Final selection','top 5 sharp chunks']]}]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: retrieve, rerank, cite, answer',center:['RAG Pipeline','Retrieve → Cite'],branches:[
  {h:'1. Query Rewriting',items:['Expand multi-turn follow-ups','Standalone search query','Fixes “What about India?”']},
  {h:'2. 2-Stage Funnel',items:['Hybrid top-30 (fast)','Cross-encoder top-5 (sharp)','Beats stuffing 30 chunks']},
  {h:'3. Grounded Prompt',items:['XML <doc id="..."> tags','Explicit UNKNOWN fallback','Avoid lost-in-the-middle']},
  {h:'4. Citation Verification',items:['Require [doc_id] inline','Regex check IDs in Python','Prevent fake citations']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 24 Conclusion: Production RAG',sub:'Two-stage precision, grounded prompts, and verified citations',cards:[
  ['1. Rewrite Follow-Ups','Turn conversational follow-ups into standalone search queries first.'],
  ['2. Retrieve 30, Rerank 5','Bi-encoders give speed; cross-encoders give precision on the shortlist.'],
  ['3. Ground & Cite','Wrap chunks in <doc> tags, enforce UNKNOWN fallback, and require [id] citations.'],
  ['4. Verify in Code','Check that every cited ID actually came from your retrieved top-5 list.']
 ]}
],
d25:[
 {main:1,t:'flow',cap:'Diagnosing RAG with the RAG Triad',s:[['Golden test set','question + gold facts / doc IDs'],['Check Context Recall','low? fix chunking, BM25, reranker'],['Check Faithfulness','low? fix prompt, T=0, citations'],['Check Answer Relevance','did it answer the user’s ask?'],['Gate in CI','re-run on every chunk/prompt edit']]},
 {at:'3 ·',t:'lanes',cap:'The RAG Triad: isolate retriever vs. generator',rows:[[['Retriever Metrics','Context Recall · Context Precision'],['Generator Metrics','Faithfulness · Answer Relevance']],[['Never prompt-tune a retriever failure — measure both!']]]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: evaluating RAG',center:['Evaluating RAG','The RAG Triad'],branches:[
  {h:'1. Retriever Evals',items:['Context Recall: fetched gold?','Context Precision: ranked top?','Fix: chunking, BM25, rerank']},
  {h:'2. Generator Evals',items:['Faithfulness: no extra claims','Answer Relevance: on-topic?','Fix: prompt, T=0, citations']},
  {h:'3. LLM-as-a-Judge',items:['Atomic claim decomposition','Strict rubric prompt','Calibrate vs. 30 human labels']},
  {h:'4. CI Regression Gate',items:['Golden 100-case eval set','Re-run on every change','Prevent silent drops']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 25 Conclusion: Evaluating RAG',sub:'Pinpoint retriever vs. generator bugs with the RAG Triad',cards:[
  ['1. Separate the Two Halves','Measure Retriever (Recall/Precision) independently from Generator (Faithfulness).'],
  ['2. Faithfulness ≠ Relevance','An answer can be 100% grounded in context yet still dodge the user’s question.'],
  ['3. Calibrate Your Judge','Break answers into atomic claims and calibrate LLM-as-a-judge against human labels.'],
  ['4. Next Up (Days 26–27)','Week 4 Recap + Project 3: Build & ship a Production RAG Q&A Assistant.']
 ]}
],
d26:[
 {main:1,t:'flow',cap:'Production RAG Q&A assistant',s:[['Ingest & chunk','recursive split + overlap + metadata'],['Hybrid retrieve','pre-filtered dense + BM25 + RRF'],['Rerank top-5','cross-encoder or top RRF shortlist'],['Grounded answer','<doc> tags + [id] citations + UNKNOWN'],['Verify & log','check cited IDs + Context Recall']]},
 {at:'Part A',top:1,t:'flow',cap:'Your Week 4 in one line',s:[['Day 21','embeddings & cosine similarity'],['Day 22','chunking & metadata pre-filtering'],['Day 23','HNSW vector DBs & hybrid RRF'],['Day 24','retrieve, rerank, cite, verify'],['Day 25','evaluating RAG (the RAG Triad)']]},
 {at:'Memory hooks',t:'mindmap',cap:'Mind map: Week 4 + RAG Q&A Assistant',center:['Week 4 Synthesis','RAG Assistant'],branches:[
  {h:'1. Indexing (Days 21–22)',items:['Same embedding model always','Recursive ~600 tok + overlap','Metadata: tenant, doc_id, page']},
  {h:'2. Retrieval (Days 23–24)',items:['Pre-filter tenant before search','Hybrid HNSW + BM25 + RRF','Cross-encoder rerank 30 → 5']},
  {h:'3. Grounded Answer',items:['XML <doc> tags + T=0','Inline [doc_id] citations','Explicit UNKNOWN fallback']},
  {h:'4. Verification & Eval',items:['Verify cited IDs in Python','Fake embedder/LLM unit tests','Track Recall & Faithfulness']}
 ]},
 {at:'Spaced revision',t:'summary',cap:'Day 26 Conclusion: Project 3 Started',sub:'Modular RAG assistant ready for evaluation and API wrapping',cards:[
  ['1. Clean Module Split','Keep ingest, retrieve, and answer separate so each stage is easy to test and eval.'],
  ['2. Hybrid + Pre-Filter','Tenant-filtered dense + BM25 fused via RRF catches both meaning and exact IDs.'],
  ['3. Verified Citations','Check every cited [doc_id] in Python and return UNKNOWN when context is missing.'],
  ['4. Next Step (Day 27)','Run 15-case RAG Triad evals, add LRU cache + FastAPI /ask, and ship v0.1.']
 ]}
],
d27:[
 {main:1,t:'flow',cap:'Shipping RAG Assistant v0.1',s:[['Run 15-case RAG eval','log Context Recall & Faithfulness'],['Fix weakest stage','chunking/BM25 or prompt grounding'],['Add LRU query cache','instant hits on repeated FAQs'],['Wrap in FastAPI','POST /ask → {answer, citations}'],['README + tag v0.1','push, pin, and review Week 4']]},
 {at:'4 ·',t:'bars',cap:'Illustrative RAG eval progression',rows:[['Baseline Recall',73],['After Hybrid+Overlap',93],['Faithfulness',96]],foot:'Publish real baseline & improved metrics in your project README.'},
 {at:'7 ·',t:'mindmap',cap:'Mind map: caching, API & shipping RAG',center:['Ship Project 3','RAG API + Cache'],branches:[
  {h:'1. Tenant-Safe Cache',items:['O(1) OrderedDict LRU cache','Key: (tenant, norm_query)','Invalidate on doc re-index']},
  {h:'2. FastAPI Endpoint',items:['POST /ask {question, tenant}','Return {answer, citations}','TestClient API tests']},
  {h:'3. RAG Triad Metrics',items:['Context Recall & Precision','Faithfulness & Relevance','Publish table in README']},
  {h:'4. Week 5 Ahead',items:['AI Agents & ReAct loop','LangGraph StateGraph','HITL & error recovery']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 27 Conclusion: Project 3 Shipped',sub:'Measured RAG API with tenant-safe LRU caching',cards:[
  ['1. Measured Quality','15-case RAG Triad evals prove both retrieval recall and answer faithfulness.'],
  ['2. Tenant-Safe Caching','O(1) LRU cache keyed by (tenant, query) speeds up FAQs without leaking data.'],
  ['3. Structured Citations','FastAPI POST /ask returns verifiable doc IDs alongside the grounded answer.'],
  ['4. Week 4 Complete','Next up: Module 5 (AI Agents, LangGraph StateGraph, and HITL).']
 ]}
],
d28:[
 {main:1,t:'flow',cap:'ReAct agent loop (Reason → Act → Observe)',s:[['User goal + tool list','system prompt + available tools'],['Reason (LLM decides)','need a tool, or ready to answer?'],['Act (run tool)','your code validates & runs tool'],['Observe (tool result)','append ToolMessage → loop back'],['Final answer (or cap)','stop when no tool_calls remain']],loop:'repeat until done or recursion_limit reached'},
 {at:'3 ·',t:'cmp',cap:'Fixed workflow vs. AI agent',cols:[{h:'Fixed workflow',s:[['Predictable steps','A → B → C in code'],['Fast & cheap','minimal LLM calls'],['Best for','structured extraction, RAG']]},{h:'AI agent',s:[['Dynamic routing','LLM picks next tool in loop'],['Higher cost/latency','multiple model turns'],['Best for','open-ended multi-tool tasks']]}]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: AI agents & ReAct loop',center:['AI Agents','ReAct & create_agent'],branches:[
  {h:'1. Workflow vs. Agent',items:['Fixed rails vs. dynamic loop','Use workflow if predictable','Agent only when needed']},
  {h:'2. ReAct Loop',items:['Reason → Act → Observe','Loops until no tool_calls','Always set recursion_limit']},
  {h:'3. LangChain v1',items:['create_agent(model, tools)','Built on LangGraph runtime','Docstrings = tool schema']},
  {h:'4. Resilience',items:['Return error hints, don’t crash','Keep tool list focused (<10)','Log every tool hop']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 28 Conclusion: AI Agents',sub:'Dynamic ReAct loops powered by create_agent and step caps',cards:[
  ['1. Workflow Before Agent','Prefer deterministic workflows whenever steps are known ahead of time.'],
  ['2. ReAct Loop','Agents alternate Reason → Act → Observe until they have enough evidence to answer.'],
  ['3. LangChain v1 create_agent','Wires model, typed Python tools, and LangGraph runtime cleanly.'],
  ['4. Always Cap Steps','Enforce recursion_limit so ambiguous tool errors never cause infinite loops.']
 ]}
],
d29:[
 {main:1,t:'flow',cap:'LangGraph StateGraph with checkpointing',s:[['Load checkpoint','by configurable.thread_id'],['Run current node','reads State, returns partial diff'],['Apply reducers & save','add_messages appends; snapshot saved'],['Follow edge','fixed or conditional routing'],['Return final state','ready to resume on next turn']]},
 {at:'3 ·',t:'lanes',cap:'How State, Nodes, Reducers & Checkpointers fit',rows:[[['State (TypedDict)','shared schema across the graph']],[['Nodes return partial dicts','Reducers (add_messages) merge safely']],[['Checkpointer + thread_id','InMemorySaver (dev) · PostgresSaver (prod)']]]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: LangGraph StateGraph & memory',center:['LangGraph','State & Checkpoints'],branches:[
  {h:'1. StateGraph Core',items:['TypedDict State schema','Nodes return partial diffs','Fixed & conditional edges']},
  {h:'2. Reducers',items:['Overwrite vs. append','add_messages keeps history','Safe for parallel branches']},
  {h:'3. Checkpointing',items:['Snapshots after every node','Keyed by thread_id','Enables crash recovery & HITL']},
  {h:'4. Dev vs. Prod',items:['InMemorySaver: local/CI only','PostgresSaver: production DB','Separate thread vs. user store']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 29 Conclusion: LangGraph State',sub:'Explicit state machines with durable per-thread checkpoints',cards:[
  ['1. Explicit State Machine','StateGraph replaces messy while-loops with clear nodes and edges.'],
  ['2. Partial Updates + Reducers','Nodes return only changed keys; add_messages appends turns safely.'],
  ['3. Thread Checkpointing','Checkpointers snapshot state after each step under configurable.thread_id.'],
  ['4. Production Persistence','Use InMemorySaver only in dev/tests; deploy PostgresSaver in production.']
 ]}
],
d30:[
 {main:1,t:'flow',cap:'HITL interrupt() & safe tool execution',s:[['Agent proposes write tool','e.g. issue_refund(order_id, ₹480)'],['Hit interrupt() gate','checkpoint saved; execution pauses'],['Human reviews & decides','approve, edit args, or reject'],['Command(resume=...)','resumes exact thread_id from DB'],['Execute idempotently','safe on retry; return result']]},
 {at:'3 ·',t:'cmp',cap:'Read-only tools vs. gated write tools',cols:[{h:'Read-only tools',s:[['search_docs, get_order','no side effects'],['Auto-run','zero user friction'],['Return error hints','LLM self-corrects']]},{h:'Write / external tools',s:[['refund, email, delete','irreversible side effects'],['HITL interrupt() gate','human approves or edits'],['Idempotency key','safe against retries']]}]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: HITL & tool error recovery',center:['Safe Agents','HITL & Recovery'],branches:[
  {h:'1. HITL Gates',items:['interrupt() pauses at checkpoint','Human approves/edits/rejects','Command(resume=...) continues']},
  {h:'2. Selective Gating',items:['Auto-run read-only tools','Gate writes & external sends','Requires DB checkpointer']},
  {h:'3. Error Recovery',items:['Catch recoverable ValueErrors','Return clear hint in ToolMessage','Fail fast on fatal 401 auth']},
  {h:'4. Idempotency',items:['Unique key per write intent','Safe on retry or resume','Prevents double charges']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 30 Conclusion: HITL & Recovery',sub:'Pause risky writes with interrupt() and recover cleanly from errors',cards:[
  ['1. Gate Irreversible Writes','Use LangGraph interrupt() + checkpointer before refunds, emails, or deletes.'],
  ['2. Self-Correcting Errors','Return actionable error hints in ToolMessage for recoverable input mistakes.'],
  ['3. Support Human Edits','Command(resume=...) lets humans approve, reject, or tweak tool arguments.'],
  ['4. Idempotency Keys','Protect write tools so retries or resumed checkpoints never double-execute.']
 ]}
],
d31:[
 {main:1,t:'flow',cap:'Supervisor multi-agent delegation',s:[['User request → Supervisor','sees high-level goal + specialists'],['Delegate to Subagent A','e.g. billing_agent (3 tools only)'],['Subagent runs in isolation','noisy logs stay in subagent thread'],['Return crisp summary','Supervisor gets verified result only'],['Synthesize final reply','or delegate next step to Subagent B']]},
 {at:'3 ·',t:'cmp',cap:'Supervisor vs. peer Handoffs',cols:[{h:'Supervisor',s:[['Central router','delegates to subagents'],['Context isolation','receives crisp summaries'],['Best for','multi-step synthesis']]},{h:'Peer Handoffs',s:[['Direct transfer','specialist talks to user'],['Fewer hops','no central router per turn'],['Best for','domain-specific chat']]}]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: multi-agent patterns',center:['Multi-Agent','Supervisor & Handoff'],branches:[
  {h:'1. When to Split',items:['Tool bloat (>10–15 tools)','Conflicting domain rules','Noisy intermediate context']},
  {h:'2. Supervisor',items:['Hub-and-spoke coordinator','Subagents wrapped as @tool','Synthesizes clean summaries']},
  {h:'3. Handoffs & Isolation',items:['Direct specialist transfer','Subagent scratchpad hidden','Saves parent context tokens']},
  {h:'4. Guardrails',items:['Start with 1 agent first','Cap global hops & budget','Cheap model for subagents']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 31 Conclusion: Multi-Agent Patterns',sub:'Delegate to isolated specialists only when 1 agent hits limits',cards:[
  ['1. One Agent First','Only split into subagents when tool bloat or context pollution hurts evals.'],
  ['2. Supervisor vs. Handoff','Supervisors synthesize across specialists; Handoffs transfer live turns directly.'],
  ['3. Context Isolation','Keep 20-page tool logs inside the subagent and return a 3-line summary.'],
  ['4. Global Hop Cap','Enforce a shared hop and cost budget so subagents never ping-pong forever.']
 ]}
],
d32:[
 {main:1,t:'flow',cap:'Evaluating an agent end-to-end',s:[['Run agent on eval task','with deterministic mocked tools'],['Capture trace & state','tool names, args, steps, tokens'],['Grade trajectory','strict, in_order, or superset'],['Grade final outcome','schema + DB state + rubric'],['Check step & cost budget','fail if steps > cap or cost spikes']]},
 {at:'3 ·',t:'lanes',cap:'Three axes of agent evaluation',rows:[[['1. Final Outcome','reply quality + mocked DB state']],[['2. Tool Trajectory','strict · in_order · superset match']],[['3. Efficiency','step count + total token cost']]]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: evaluating agents',center:['Agent Evals','Outcome, Trace, Cost'],branches:[
  {h:'1. Why Traces Matter',items:['Right reply can hide bad loops','Check mocked DB side effects','Catch skipped verifications']},
  {h:'2. Trajectory Modes',items:['strict: exact sequence match','in_order: allows extra reads','superset: all required ran']},
  {h:'3. Single vs. Full Run',items:['Single-step: fast tool-pick','Full-run: end-to-end ReAct','Mock write tools in CI']},
  {h:'4. Efficiency Budgets',items:['Track avg steps per task','Track total tokens & latency','Gate regressions in CI']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 32 Conclusion: Agent Evals',sub:'Grade Outcome, Tool Trajectory, and Step/Cost Efficiency together',cards:[
  ['1. Three Eval Axes','Check Final Outcome (including DB state), Tool Trajectory, and Step/Cost Efficiency.'],
  ['2. Flexible Trajectory Modes','Use in_order when extra read lookups are helpful; strict for rigid sequences.'],
  ['3. Sandbox Write Tools','Mock payment, email, and DB tools in CI for fast, deterministic runs.'],
  ['4. Catch Cost Regressions','Fail CI if average steps or token spend spikes even when accuracy holds.']
 ]}
],
d33:[
 {main:1,t:'flow',cap:'Stateful support agent with HITL gate',s:[['User message + thread_id','load checkpointed conversation'],['Read tools (auto)','get_order + search_policy'],['Refund? Hit interrupt()','pause & save state to DB'],['Human approves / edits','Command(resume={"approved": True})'],['Idempotent refund + log','record trace for trajectory evals']]},
 {at:'Part A',top:1,t:'flow',cap:'Your Week 5 in one line',s:[['Day 28','ReAct loop & create_agent'],['Day 29','LangGraph StateGraph & checkpoints'],['Day 30','HITL interrupt() & error recovery'],['Day 31','Supervisor, subagents & handoffs'],['Day 32','Agent trajectory & cost evals']]},
 {at:'Memory hooks',t:'mindmap',cap:'Mind map: Week 5 + Support Agent',center:['Week 5 Synthesis','Support Agent'],branches:[
  {h:'1. Agent Core (Days 28–29)',items:['create_agent / StateGraph','thread_id checkpointing','recursion_limit safety cap']},
  {h:'2. Safety (Day 30)',items:['Auto-run read tools','Gate refund with interrupt()','Idempotency key on writes']},
  {h:'3. Multi-Path Tests',items:['Test approve & reject paths','Verify mocked DB state','Check trajectory order (Day 32)']},
  {h:'4. Next Step (Day 34)',items:['FastAPI /chat & /approve','Publish evals in README','Ship v0.1']}
 ]},
 {at:'Spaced revision',t:'summary',cap:'Day 33 Conclusion: Project 4 Started',sub:'Checkpointed support agent with safe HITL refund gating',cards:[
  ['1. Read Auto, Write Gated','Lookup tools run automatically; refunds pause at interrupt() for human review.'],
  ['2. Test Both Outcomes','Verify approve, reject, and tool-trajectory paths in pytest with InMemorySaver.'],
  ['3. Idempotent Writes','Guard issue_refund with an idempotency key so resumes never double-refund.'],
  ['4. Next Step (Day 34)','Wrap in FastAPI /chat + /approve, run 10-ticket evals, and ship v0.1.']
 ]}
],
d34:[
 {main:1,t:'flow',cap:'FastAPI HITL agent endpoints',s:[['POST /chat {thread_id, msg}','invoke graph with recursion_limit'],['Interrupted on refund?','return status="pending_approval"'],['POST /approve {thread_id, ok}','invoke Command(resume={"approved": ok})'],['Run trajectory + cost evals','record pass rate & avg steps'],['README + tag v0.1','push, pin, and review Week 5']]},
 {at:'4 ·',t:'bars',cap:'Illustrative support agent eval metrics',rows:[['Trajectory Pass',90],['HITL Gate Safety',100],['Avg Steps (×10)',24]],foot:'Track trajectory pass rate alongside average steps per ticket.'},
 {at:'7 ·',t:'mindmap',cap:'Mind map: shipping the Support Agent',center:['Ship Project 4','HITL Agent API'],branches:[
  {h:'1. Async HITL API',items:['POST /chat returns immediately','pending_approval status for UI','Never block HTTP on human']},
  {h:'2. Auth & Safety',items:['Role-check POST /approve','Enforce recursion_limit','PostgresSaver in production']},
  {h:'3. Measured README',items:['Trajectory pass rate','Avg step count & token cost','Curl examples + TestClient']},
  {h:'4. Week 6 Ahead',items:['MCP (Tools/Resources/Prompts)','Tracing & Observability','Caching, Gateways & Deploy']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 34 Conclusion: Project 4 Shipped',sub:'Production-ready HITL agent API with trajectory evals',cards:[
  ['1. Non-Blocking HITL','/chat returns pending_approval immediately; /approve resumes via Command(resume=...).'],
  ['2. Auth-Protected /approve','Never let unauthenticated callers approve their own write actions.'],
  ['3. Trajectory + Cost Metrics','Publish pass rate and avg step count in README to prove efficiency.'],
  ['4. Week 5 Complete','Next up: Module 6 (MCP, Observability, Caching, Gateways, and Deployment).']
 ]}
],
d35:[
 {main:1,t:'flow',cap:'MCP Host, Client, Transport & Server',s:[['MCP Host (Agent / IDE)','manages LLM + user permissions'],['MCP Client (1:1 link)','discovers tools/list & resources/list'],['JSON-RPC Transport','stdio (local) or Streamable HTTP'],['MCP Server','exposes Tools, Resources & Prompts'],['Return structured result','fed back to LLM as observation']]},
 {at:'3 ·',t:'lanes',cap:'MCP solves the N × M integration problem',rows:[[['N AI Hosts (IDE, Chat, Agent)'],['↕  1 Open JSON-RPC 2.0 Protocol (MCP)  ↕'],['M Servers (GitHub, Postgres, Slack, Docs)']],[['Tools (actions) · Resources (read URIs) · Prompts (templates)']]]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: Model Context Protocol (MCP)',center:['MCP Standard','Tools, Resources, Prompts'],branches:[
  {h:'1. Why MCP',items:['Fixes N×M custom adapters','Like USB-C for AI tools','JSON-RPC 2.0 protocol']},
  {h:'2. Three Primitives',items:['Tools: model-called actions','Resources: read-only URIs','Prompts: user templates']},
  {h:'3. Transports',items:['stdio: local subprocess','Streamable HTTP: remote API','Never print() to stdout in stdio!']},
  {h:'4. Host Security',items:['Host gates risky tool calls','Avoid 50-tool bloat (Day 31)','Validate external server data']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 35 Conclusion: MCP',sub:'One standard protocol connecting AI hosts to tools, data, and prompts',cards:[
  ['1. N×M → Open Standard','MCP lets any AI Host connect to any Tool/Data Server over JSON-RPC 2.0.'],
  ['2. Three Clear Primitives','Separate side-effect Tools from read-only Resources and user Prompts.'],
  ['3. Two Transports','Use stdio locally (logs to stderr!) and Streamable HTTP for remote services.'],
  ['4. Host Keeps Control','The Host app still enforces tool selection limits and HITL approval gates.']
 ]}
],
d36:[
 {main:1,t:'flow',cap:'Tracing spans across a RAG request',s:[['Start root trace','scrub PII from user query'],['Span: retrieve (120 ms)','log doc_count & cache_hit'],['Span: rerank (280 ms)','top 30 → top 5 chunks'],['Span: llm_call (1,450 ms)','log TTFT, tokens & USD cost'],['Export & alert on p95','flag latency budget violations']]},
 {at:'3 ·',t:'seg',cap:'Illustrative 1,850 ms latency budget breakdown',s:[['retrieve','120 ms',120,'c1'],['rerank','280 ms',280,'c2'],['llm_call','1,450 ms',1450,'c4']]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: observability & latency budgets',center:['Observability','Traces, Spans & p95'],branches:[
  {h:'1. Traces & Spans',items:['1 trace_id per full request','Child spans per stage','Propagate ID across services']},
  {h:'2. Latency Budgets',items:['Track p50, p95, p99 (not mean)','Budget ms per span','Optimize slowest stage first']},
  {h:'3. Cost Telemetry',items:['Log tokens_in & tokens_out','Tag model_id & prompt_ver','Slice spend by feature']},
  {h:'4. Log Privacy',items:['Scrub emails, phones, keys','Mask BEFORE exporting spans','Never log raw secrets']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 36 Conclusion: Observability',sub:'Time every span, watch p95 tail latency, and scrub PII',cards:[
  ['1. Trace Everything','One trace_id stitches FastAPI, retrieval, tools, and LLM spans together.'],
  ['2. Watch p95, Not Mean','Tail percentiles expose slow retries and timeouts hidden by averages.'],
  ['3. Budget Each Span','Set millisecond targets per stage so you optimize the real bottleneck.'],
  ['4. Scrub PII First','Always mask user emails, tokens, and secrets before exporting traces.']
 ]}
],
d37:[
 {main:1,t:'flow',cap:'Semantic cache, router & prefix cache',s:[['Semantic cache check','cosine ≥ 0.95 & same tenant?'],['Route by difficulty','easy 80% → mini · hard 20% → frontier'],['Static prefix first','system + tools + docs (KV hit!)'],['Dynamic suffix last','timestamp + user question at end'],['Store & return','cache non-personalized FAQs']]},
 {at:'3 ·',t:'cmp',cap:'Prompt caching vs. semantic caching',cols:[{h:'Prompt caching',s:[['Exact prefix match','KV state reused by provider'],['Static rules first','dynamic input at end'],['Safe for all users','cuts input cost 50–90%']]},{h:'Semantic caching',s:[['Vector cosine ≥ 0.95','matches paraphrased FAQs'],['Instant 0-LLM hit','skips model call completely'],['Public FAQs only','never cache live personal data']]}]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: caching & model routing',center:['Cost & Speed','Caching & Routing'],branches:[
  {h:'1. Prompt Caching',items:['Static system/tools first','Dynamic user/date last','Check min 1,024-tok threshold']},
  {h:'2. Semantic Caching',items:['Strict threshold (≥ 0.95)','Tenant-scoped cache key','Skip live personalized queries']},
  {h:'3. Model Routing',items:['80% easy → mini/flash','20% hard → frontier model','Cascade on validation fail']},
  {h:'4. Measurement',items:['Track cache hit rate %','Verify mini quality on evals','Monitor TTFT & cost drops']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 37 Conclusion: Caching & Routing',sub:'Static prefixes first, strict semantic caches, and smart routing',cards:[
  ['1. Static Prefix First','Keep system rules, tools, and examples first so KV prompt caching hits every call.'],
  ['2. Strict Semantic Cache','Use ≥ 0.95 similarity on public FAQs only—never cache live personalized data.'],
  ['3. Route 80% to Mini','Send routine queries to fast small models and escalate only hard cases.'],
  ['4. Verify Quality','Always prove the routed mini model passes your eval suite before cutting over.']
 ]}
],
d38:[
 {main:1,t:'flow',cap:'LLM Gateway with rate limit & circuit breaker',s:[['Request hits Gateway','check API key + user rate limit'],['Check Circuit Breaker','OPEN on A? skip straight to B!'],['Call primary (timeout)','5xx/429 spikes trip breaker OPEN'],['Fallback to Provider B','e.g. OpenAI → Anthropic / Gemini'],['Half-Open probe later','1 test passes → close back to A']]},
 {at:'3 ·',t:'lanes',cap:'Circuit Breaker state machine',rows:[[['CLOSED (Normal)','traffic flows to Primary A']],[['OPEN (Tripped)','0 ms fast-failover to Backup B during cooldown']],[['HALF-OPEN (Probe)','1 test request checks if A recovered']]]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: gateways, fallbacks & breakers',center:['Resilience','Gateway & Breakers'],branches:[
  {h:'1. LLM Gateway',items:['Central keys & spend tracking','Per-tenant rate limiting','Unified provider interface']},
  {h:'2. Circuit Breaker',items:['CLOSED → OPEN → HALF-OPEN','Prevents cascading timeouts','0 ms failover when OPEN']},
  {h:'3. Fallbacks',items:['primary.with_fallbacks([b])','Cap primary retries to 1–2','Test backup in CI evals!']},
  {h:'4. Load Testing',items:['Test realistic 3k-tok prompts','Find p95 TTFT & TPM limits','Verify graceful 429 handling']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 38 Conclusion: Gateways & Breakers',sub:'Protect latency and uptime with rate limits, breakers, and backups',cards:[
  ['1. Centralize at Gateway','Manage auth, per-tenant rate limits, and logging in one gateway layer.'],
  ['2. Trip Fast with Breakers','An OPEN circuit breaker routes straight to Backup B in 0 ms without waiting.'],
  ['3. Test Backup Models','Run your CI eval suite against fallback models before an outage hits.'],
  ['4. Load Test Real Prompts','Use realistic prompt sizes to find TPM limits and p95 TTFT bottlenecks.']
 ]}
],
d39:[
 {main:1,t:'flow',cap:'CI eval gate to Docker & SSE deploy',s:[['Pull Request → CI Tests','pytest + fake-model regression evals'],['Build slim Docker image','multi-stage · non-root · no secrets'],['Deploy + /healthz check','inject API keys via runtime env'],['Stream SSE chunks','data: {token}\\n\\n · no buffering'],['Trace & alert on p95','zero-downtime rollback if needed']]},
 {at:'3 ·',t:'cmp',cap:'Naive container vs. production AI container',cols:[{h:'Naive Dockerfile',s:[['Single fat image','1.5 GB with build tools'],['Runs as root','wide blast radius'],['ENV API_KEY=...','leaked in image history']]},{h:'Production multi-stage',s:[['Slim runtime stage','~180 MB python-slim'],['Non-root USER','least privilege container'],['Runtime secrets + /healthz','fast, safe, no LLM in healthz']]}]},
 {at:'7 ·',t:'mindmap',cap:'Mind map: Docker, SSE & CI eval gates',center:['Deployment','Docker, SSE & CI'],branches:[
  {h:'1. Streaming SSE',items:['FastAPI StreamingResponse','data: {json}\\n\\n format','X-Accel-Buffering: no']},
  {h:'2. Slim Docker',items:['Multi-stage builder → slim','Non-root USER appuser','Runtime secrets only (no ENV)']},
  {h:'3. Health & Ops',items:['/healthz NEVER calls LLM','.dockerignore .env & .venv','Graceful shutdown timeouts']},
  {h:'4. CI Eval Gates',items:['Fake-model unit tests on PR','Regression eval thresholds','Block merge on drops']}
 ]},
 {at:'11 ·',t:'summary',cap:'Day 39 Conclusion: Production Deploy',sub:'Stream over SSE, ship slim non-root containers, and gate merges in CI',cards:[
  ['1. Unbuffered SSE','Stream tokens with text/event-stream and X-Accel-Buffering: no.'],
  ['2. Secure Multi-Stage Docker','Keep images slim, run as non-root, and inject API keys only at runtime.'],
  ['3. Lightweight /healthz','Health checks must be instant and free—never call an LLM inside /healthz.'],
  ['4. CI Eval Gates','Block broken prompts and regressions automatically on every pull request.']
 ]}
],
d40:[
 {main:1,t:'flow',cap:'MCP Server + Observable Gateway',s:[['FastAPI Gateway entry','rate limit + scrub PII + root trace'],['Cache & model router','static prefix first · mini vs. frontier'],['Circuit breaker + fallback','CLOSED → OPEN → backup provider'],['FastMCP tool/resource','JSON-RPC · logs strictly to stderr'],['Stream SSE + export spans','track p95 latency & token cost']]},
 {at:'Part A',top:1,t:'flow',cap:'Your Week 6 in one line',s:[['Day 35','MCP: Tools, Resources & Prompts'],['Day 36','Observability: Traces, Spans & p95'],['Day 37','Prompt/Semantic Caching & Routing'],['Day 38','Gateways, Fallbacks & Circuit Breakers'],['Day 39','Docker, SSE Streaming & CI Eval Gates']]},
 {at:'Memory hooks',t:'mindmap',cap:'Mind map: Week 6 + MCP Gateway',center:['Week 6 Synthesis','MCP + Gateway'],branches:[
  {h:'1. MCP Server (Day 35)',items:['FastMCP tools + resources','stdio logs strictly to stderr','Host enforces permissions']},
  {h:'2. Gateway Resilience',items:['Sliding-window rate limiter','3-state circuit breaker','Fallback provider tested']},
  {h:'3. Speed & Telemetry',items:['Static prefix prompt cache','PII-scrubbed trace spans','SSE /stream + /healthz']},
  {h:'4. Next Step (Day 41)',items:['Multi-stage Dockerfile','Load test p95 TTFT','Ship v0.1 + Week 6 Interview']}
 ]},
 {at:'Spaced revision',t:'summary',cap:'Day 40 Conclusion: Project 5 Started',sub:'Combining FastMCP tools with a resilient, observable FastAPI gateway',cards:[
  ['1. Pure Resilience Core','Unit-test rate limits and circuit-breaker recovery in pure Python first.'],
  ['2. Safe MCP Server','Expose typed FastMCP tools & resources while keeping all debug logs on stderr.'],
  ['3. PII-Scrubbed Gateway','Mask sensitive fields in gateway middleware so every trace span is clean.'],
  ['4. Next Step (Day 41)','Dockerize, load-test TTFT/p95, ship v0.1, and complete Week 6 Interview Prep.']
 ]}
 ],
 d41:[
  {main:1,t:'flow',cap:'Project 5 Day 2 Shipping Pipeline',n:[['v0.1 Code','FastMCP + Gateway'],['Dockerize','Non-root + health'],['Load Test','TTFT & p95 latency'],['Ship','Tag + README']],e:[['v0.1 Code','Dockerize'],['Dockerize','Load Test'],['Load Test','Ship']]},
  {at:'3 ·',t:'cmp',cap:'Stdio MCP vs HTTP Gateway Transport',L:{h:'Local Stdio (FastMCP)',b:['Stdout reserved for JSON-RPC','Debug logs go to stderr','Zero network port needed']},R:{h:'HTTP Gateway (FastAPI)',b:['/healthz & /metrics endpoints','Token-bucket + circuit breaker','PII-scrubbed OTEL traces']}},
  {at:'4 ·',t:'bars',cap:'Load Test Latency Targets (Project 5)',rows:[['TTFT p50',180,'180 ms',1],['TTFT p95',450,'450 ms',2],['End-to-End p95',1400,'1.4 s',4]],max:1600},
  {at:'7 ·',t:'mindmap',cap:'Day 41 Mind Map: Ship MCP Gateway & Week 6 Prep',root:'Ship Gateway (v0.1)',branches:[
   {t:'Container',items:['Multi-stage Dockerfile','Non-root user','/healthz probe']},
   {t:'Load & Metrics',items:['Locust / async probe','TTFT & p95 percentiles','429 & breaker alerts']},
   {t:'Week 6 Prep',items:['5 Technical Q&As','1 HR STAR story','Portfolio README']},
   {t:'DSA Pattern',items:['Sweep-line events','(+1 start, -1 end)','Peak concurrency']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 41 Conclusion: Project 5 Shipped & Week 6 Complete',sub:'From pure Python resilience core to a containerized, load-tested MCP + Gateway release',cards:[
   ['1. Clean Container','Package FastMCP + FastAPI with non-root permissions and readiness checks.'],
   ['2. Measured SLAs','Verify TTFT, p95 latency, and 429/breaker behavior under concurrent load.'],
   ['3. Week 6 Ready','Lock in 5 system-design Q&As + 1 HR story covering Agents, MCP & Observability.'],
   ['4. Next Week (Month 2)','Move from prompting & RAG into Fine-Tuning, LoRA, DPO, and vLLM serving.']
  ]}
 ],
 d42:[
  {main:1,t:'flow',cap:'Adaptation Escalation Ladder',n:[['Prompting','Zero training cost'],['RAG','Fresh private facts'],['Fine-Tuning','Style, format & skill'],['Distillation','Small fast student']],e:[['Prompting','RAG'],['RAG','Fine-Tuning'],['Fine-Tuning','Distillation']]},
  {at:'3 ·',t:'cmp',cap:'RAG vs Fine-Tuning Decision Matrix',L:{h:'Choose RAG When…',b:['Facts change daily (docs, prices)','Need inline citations & ACLs','No labeled training pairs yet']},R:{h:'Choose Fine-Tuning When…',b:['Need strict JSON/tone/domain style','Prompt instructions keep failing','Latency/cost needs smaller model']}},
  {at:'7 ·',t:'mindmap',cap:'Day 42 Mind Map: Fine-Tune vs RAG & Distillation',root:'Model Adaptation',branches:[
   {t:'Prompt & RAG',items:['System instructions','Hybrid retrieval','Dynamic knowledge']},
   {t:'Fine-Tuning',items:['Behavior & schema','Tool-use habits','Domain jargon']},
   {t:'Distillation',items:['Teacher (70B+) traces','Student (3B-8B) SFT','10x cheaper inference']},
   {t:'DSA Pattern',items:['Backtracking subsets','Include vs skip','2^n feature ablation']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 42 Conclusion: Choose the Cheapest Lever First',sub:'Prompt → RAG → Fine-Tune → Distill',cards:[
   ['1. RAG for Facts','Keep volatile or permissioned knowledge outside model weights.'],
   ['2. SFT for Behavior','Fine-tune when formatting, tone, or domain reasoning resists prompting.'],
   ['3. Distill for Scale','Train compact student models on curated teacher traces to slash cost.'],
   ['4. Next Step (Day 43)','Dive into LoRA and QLoRA to fine-tune weights on a single GPU.']
  ]}
 ],
 d43:[
  {main:1,t:'flow',cap:'LoRA Low-Rank Adapter Forward Pass',n:[['Input x','d-dim vector'],['Frozen W0','Base weights (16/4-bit)'],['LoRA B·A','Rank r << d'],['Sum Output','W0x + (α/r)BAx']],e:[['Input x','Frozen W0'],['Input x','LoRA B·A'],['Frozen W0','Sum Output'],['LoRA B·A','Sum Output']]},
  {at:'3 ·',t:'cmp',cap:'Full Fine-Tuning vs LoRA vs QLoRA',L:{h:'Full Fine-Tuning',b:['Updates 100% of weights','Needs optimizer states (AdamW)','Multi-node GPU memory']},R:{h:'LoRA / QLoRA (PEFT)',b:['Trains <1% adapter params','QLoRA: 4-bit NF4 base + BF16 LoRA','Fits 7B-8B on 1 consumer GPU']}},
  {at:'7 ·',t:'mindmap',cap:'Day 43 Mind Map: LoRA, QLoRA & PEFT',root:'PEFT / LoRA',branches:[
   {t:'Low-Rank Math',items:['ΔW = (α / r) · B · A','A ~ N(0,σ²), B = 0','Zero-init preserves base']},
   {t:'QLoRA Stack',items:['4-bit NF4 base weights','Double quantization','Paged optimizers']},
   {t:'Target Modules',items:['q_proj, k_proj, v_proj','o_proj, gate/up/down','Rank r=8..64']},
   {t:'DSA Pattern',items:['2D Matrix ops','Low-rank B @ A','Exact merge without bloat']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 43 Conclusion: Train <1% of Weights, Get Full Adaptation',sub:'LoRA and QLoRA make custom model adaptation accessible on single GPUs',cards:[
   ['1. Low-Rank Adapters','Freeze W0 and train compact A (r×k) and B (d×r) matrices.'],
   ['2. NF4 Quantization','QLoRA compresses frozen base weights to 4-bit NF4 with minimal quality loss.'],
   ['3. Merge for Zero Latency','Fold (α/r)BA into W0 after training for zero inference overhead.'],
   ['4. Next Step (Day 44)','Curate clean datasets, deduplicate, and align models with DPO.']
  ]}
 ],
 d44:[
  {main:1,t:'flow',cap:'Data Curation & DPO Alignment Pipeline',n:[['Raw Logs','Prompts + outputs'],['Clean & Dedup','MinHash + decontamination'],['SFT Baseline','Teach format & task'],['DPO Pairs','(x, y_w, y_l) preference']],e:[['Raw Logs','Clean & Dedup'],['Clean & Dedup','SFT Baseline'],['SFT Baseline','DPO Pairs']]},
  {at:'3 ·',t:'cmp',cap:'SFT vs DPO Alignment',L:{h:'Supervised Fine-Tuning (SFT)',b:['Single gold response y','Cross-entropy imitation','Teaches format & domain skill']},R:{h:'Direct Preference Opt (DPO)',b:['Chosen y_w vs Rejected y_l','No separate reward model','Sharpens helpfulness & refusals']}},
  {at:'7 ·',t:'mindmap',cap:'Day 44 Mind Map: Data Curation & DPO',root:'Data & Alignment',branches:[
   {t:'Curation',items:['Schema validation','Length & toxicity filters','Exact + MinHash dedup']},
   {t:'Decontamination',items:['N-gram overlap check','Hold out eval benchmarks','Prevent fake scores']},
   {t:'DPO Objective',items:['(prompt, chosen, rejected)','β KL penalty vs ref','Stable without PPO']},
   {t:'DSA Pattern',items:['Greedy interval scheduling','Sort by end time','Maximize GPU jobs']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 44 Conclusion: Data Quality Beats Model Size',sub:'Clean, decontaminated SFT data + DPO preference pairs unlock reliable behavior',cards:[
   ['1. Decontaminate First','Strip eval benchmark leaks before trusting any fine-tune score.'],
   ['2. Quality > Quantity','1,000 verified examples beat 100,000 noisy scraped rows.'],
   ['3. DPO Alignment','Use chosen/rejected pairs to steer tone and safety without PPO complexity.'],
   ['4. Next Step (Day 45)','Serve your tuned open-weights model fast with vLLM and quantization.']
  ]}
 ],
 d45:[
  {main:1,t:'flow',cap:'vLLM Continuous Batching & PagedAttention',n:[['Request Queue','Arriving prompts'],['Continuous Batch','Step-level scheduling'],['Paged KV Cache','Non-contiguous blocks'],['Quantized GEMM','AWQ / FP8 weights']],e:[['Request Queue','Continuous Batch'],['Continuous Batch','Paged KV Cache'],['Paged KV Cache','Quantized GEMM']]},
  {at:'3 ·',t:'cmp',cap:'Naive Static Batching vs vLLM PagedAttention',L:{h:'Naive Serving',b:['Waits for slowest sequence','Contiguous KV wastes 60%+ VRAM','FP16 weights bottleneck bandwidth']},R:{h:'vLLM + Quantization',b:['Iteration-level continuous batching','Paged KV blocks eliminate waste','AWQ/FP8 doubles memory throughput']}},
  {at:'7 ·',t:'mindmap',cap:'Day 45 Mind Map: vLLM, Quantization & Serving',root:'Open-Weights Serving',branches:[
   {t:'KV Cache Bottleneck',items:['Decode is memory-bound','Grows with seq_len × batch','Fragments without paging']},
   {t:'vLLM Engine',items:['PagedAttention blocks','Continuous batching','Prefix caching']},
   {t:'Quantization',items:['AWQ / GPTQ (4-bit)','FP8 on Hopper/Ada','Throughput vs perplexity']},
   {t:'DSA Pattern',items:['Page-table allocator','Free-list O(1) pop/push','Allocate & evict KV pages']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 45 Conclusion: Serve Open-Weights Like Production',sub:'PagedAttention, continuous batching, and 4/8-bit quantization maximize tokens/sec',cards:[
   ['1. Memory-Bound Decode','Optimize VRAM bandwidth and KV cache footprint before chasing FLOPs.'],
   ['2. PagedAttention','Store KV cache in fixed-size pages to pack more concurrent requests.'],
   ['3. Safe Quantization','Use AWQ or FP8 and always re-run your eval suite after quantizing.'],
   ['4. Next Step (Day 46)','Monitor production drift, model routing, and Month 2 integration.']
  ]}
 ],
 d46:[
  {main:1,t:'flow',cap:'Native Realtime Multimodal Voice Loop',n:[['Mic + Cam','16kHz PCM + 1 fps'],['VAD Check','Detect speech / barge-in'],['Live Session','WebRTC ↔ WebSocket'],['Audio Out','24kHz stream + flush']],e:[['Mic + Cam','VAD Check'],['VAD Check','Live Session'],['Live Session','Audio Out']]},
  {at:'3 ·',t:'cmp',cap:'Cascaded Voice vs Native Realtime Multimodal',L:{h:'Cascaded (STT → LLM → TTS)',b:['3 sequential hops (~1.5–3 s)','Strips vocal tone & emotion','Easy deterministic text filter']},R:{h:'Native Realtime (Gemini Live)',b:['1 model audio-in → audio-out (~350 ms)','Preserves prosody & cadence','Requires VAD + barge-in flush']}},
  {at:'7 ·',t:'mindmap',cap:'Day 46 Mind Map: Multimodal & Realtime Voice',root:'Realtime Voice & Video',branches:[
   {t:'Transport',items:['WebRTC (UDP + AEC)','WebSockets (server-server)','Ephemeral client tokens']},
   {t:'Turn & Interrupt',items:['VAD speech detection','Barge-in cancel','Flush playback buffer']},
   {t:'Multimodal',items:['16kHz PCM audio','1 fps video frames','Async tool calls']},
   {t:'DSA Pattern',items:['Run-Length Encoding','Single O(n) pass','Flush final (cur, count)']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 46 Conclusion: Sub-500ms Voice Agents',sub:'Combine native audio streaming, WebRTC echo cancellation, and instant barge-in',cards:[
   ['1. Skip Extra Hops','Native audio-in/audio-out cuts latency from ~2 s down to ~350 ms.'],
   ['2. Barge-In Ready','Use VAD + echo cancellation and flush client audio immediately on interrupt.'],
   ['3. Non-Blocking Tools','Run tool calls asynchronously so dead air never breaks the conversation.'],
   ['4. Next Step (Day 47)','Recap Week 7 and build Project 6: Fine-Tuned & Quantized Domain Model.']
  ]}
 ],
 d47:[
  {main:1,t:'flow',cap:'Project 6 Fine-Tuning & Eval Pipeline',n:[['Curate + Clean','Dedup + 100-item holdout'],['Baseline Eval','Score untuned model'],['QLoRA + DPO','4-bit NF4 + preference'],['Merge + Serve','merge_and_unload → vLLM']],e:[['Curate + Clean','Baseline Eval'],['Baseline Eval','QLoRA + DPO'],['QLoRA + DPO','Merge + Serve']]},
  {at:'Part B',t:'cmp',cap:'Untuned Baseline vs Tuned & Merged Model',L:{h:'Untuned Base (3B–8B)',b:['Needs long few-shot prompts','Inconsistent JSON/domain style','Higher token cost per call']},R:{h:'QLoRA SFT + DPO Merged',b:['Short zero-shot system prompt','High schema & domain accuracy','Zero adapter overhead after merge']}},
  {at:'Memory hooks',t:'mindmap',cap:'Day 47 Mind Map: Project 6 Fine-Tuning',root:'Project 6: Tuned Model',branches:[
   {t:'Data Hygiene',items:['Exact + MinHash dedup','N-gram decontamination','Locked 100-item eval']},
   {t:'Training',items:['QLoRA SFT (r=16)','Low-LR DPO pass','Monitor eval loss']},
   {t:'Release Prep',items:['merge_and_unload()','Compare vs baseline','Pin training config']},
   {t:'DSA Pattern',items:['Counter + Min-Heap','O(n + u log k)','Top-K frequent tokens']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 47 Conclusion: Project 6 Built & Measured',sub:'Prove every fine-tuning gain against a locked, decontaminated baseline',cards:[
   ['1. Lock Eval First','Measure the untuned model on a clean holdout before any training run.'],
   ['2. QLoRA + DPO','Adapt <1% of weights with SFT, then sharpen preferences with low-LR DPO.'],
   ['3. Merge Cleanly','Fold adapters back into base weights for zero-overhead serving.'],
   ['4. Next Step (Day 48)','Quantize to 4-bit, benchmark on vLLM, and complete Week 7 Interview Prep.']
  ]}
 ],
 d48:[
  {main:1,t:'flow',cap:'Project 6 Day 2 Shipping Pipeline',n:[['Quantize','4-bit AWQ / GGUF'],['Serve vLLM','/v1 OpenAI-compatible'],['Re-Eval','Verify post-quant accuracy'],['Ship v0.1','Model Card + benchmark']],e:[['Quantize','Serve vLLM'],['Serve vLLM','Re-Eval'],['Re-Eval','Ship v0.1']]},
  {at:'3 ·',t:'cmp',cap:'Before vs After Quantization Verification',L:{h:'Merged BF16 Model',b:['Full 16-bit weight precision','2× VRAM per parameter','Reference accuracy score']},R:{h:'4-bit AWQ on vLLM',b:['~3.5× smaller weight VRAM','Faster memory-bound decode','Must pass post-quant eval']}},
  {at:'7 ·',t:'mindmap',cap:'Day 48 Mind Map: Ship Tuned Model & Week 7 Prep',root:'Ship Project 6 (v0.1)',branches:[
   {t:'Quantize & Serve',items:['AWQ / GGUF Q4_K_M','vllm serve /v1','PagedAttention headroom']},
   {t:'Benchmark Table',items:['Base vs BF16 vs 4-bit','Accuracy + TTFT + tok/s','Model Card + config']},
   {t:'Week 7 Prep',items:['5 Technical Q&As','1 HR trade-off story','Project 6 45s pitch']},
   {t:'DSA Pattern',items:['Binary Search on Answer','Monotonic feasibility','O(n log M) min_rate']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 48 Conclusion: Project 6 Shipped & Week 7 Complete',sub:'From raw domain data to a quantized, benchmarked vLLM deployment',cards:[
   ['1. Verify After Quant','Never assume 4-bit preserves strict JSON—always re-run eval.py.'],
   ['2. 3-Row Proof','Show Base vs. Merged BF16 vs. 4-bit vLLM side by side in your README.'],
   ['3. Week 7 Ready','Master LoRA math, DPO, PagedAttention, and Realtime Voice Q&As.'],
   ['4. Next Week (Week 8)','Scale to production: multi-region DR, AI security, unit economics & system design.']
  ]}
 ],
 d49:[
  {main:1,t:'flow',cap:'Multi-Region Production AI Architecture',n:[['Global LB','Health-checked routing'],['Stateless Pods','HPA on concurrency'],['Bounded Queue','202 jobs or 429 backpressure'],['Multi-Region DR','Failover + RTO/RPO drills']],e:[['Global LB','Stateless Pods'],['Stateless Pods','Bounded Queue'],['Bounded Queue','Multi-Region DR']]},
  {at:'3 ·',t:'cmp',cap:'Fragile Single-Region vs Resilient Multi-Region',L:{h:'Fragile Setup',b:['In-memory session dicts','Unbounded queues (OOM crash)','GPU autoscale on CPU%']},R:{h:'Resilient Production',b:['Stateless pods + Redis/Postgres','429 Retry-After backpressure','Autoscale on queue depth / KV%']}},
  {at:'7 ·',t:'mindmap',cap:'Day 49 Mind Map: Scaling, Multi-Region & DR',root:'Production Scaling & DR',branches:[
   {t:'Scaling',items:['Stateless API tier','GPU scale on queue/KV%','Async 202 job queues']},
   {t:'Backpressure',items:['Bounded semaphores','HTTP 429 + Retry-After','Load shedding early']},
   {t:'Disaster Recovery',items:['RTO vs RPO targets','Active-Active vs Passive','Scheduled failover drills']},
   {t:'DSA Pattern',items:['Consistent Hashing Ring','bisect_left + wrap','Only ~1/N keys move']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 49 Conclusion: Scale Without Single Points of Failure',sub:'Stateless ingress, bounded backpressure, and tested multi-region failover',cards:[
   ['1. Separate State','Keep API pods stateless so orchestrators can scale and restart them freely.'],
   ['2. Enforce Backpressure','Return 429 Retry-After at safe limits instead of letting bursts OOM workers.'],
   ['3. Drill Your DR','Define RTO/RPO and test multi-region failover across both models and data.'],
   ['4. Next Step (Day 50)','Lock down production AI with OWASP LLM Top 10, PII/DLP, and red teaming.']
  ]}
 ],
 d50:[
  {main:1,t:'flow',cap:'Defense-in-Depth AI Security Pipeline',n:[['Ingress + DLP','Auth + Presidio PII scrub'],['Policy Screen','Catch indirect injection'],['Scoped Tools','Per-user ACLs + HITL'],['Audit + Red Team','Append-only log + CI ASR']],e:[['Ingress + DLP','Policy Screen'],['Policy Screen','Scoped Tools'],['Scoped Tools','Audit + Red Team']]},
  {at:'3 ·',t:'cmp',cap:'Prompt-Only "Security" vs Defense in Depth',L:{h:'Weak Prompt-Only Rules',b:['Secrets inside system prompt','Unfiltered RAG chunks','Agent has raw SQL/shell']},R:{h:'Engineering Defense in Depth',b:['Server-side ACLs & secrets','DLP/PII scrub before egress','Least-privilege tools + HITL']}},
  {at:'7 ·',t:'mindmap',cap:'Day 50 Mind Map: AI Security, Red Teaming & PII',root:'AI Security & Compliance',branches:[
   {t:'OWASP LLM Top 10',items:['LLM01 Prompt Injection','LLM02 Info Disclosure','LLM06 Excessive Agency']},
   {t:'PII & DLP',items:['Presidio pre-egress scrub','Pseudonymize before LLM','Clean telemetry spans']},
   {t:'Verification',items:['Automated red-team CI','Track Attack Success Rate','Append-only audit logs']},
   {t:'DSA Pattern',items:['Prefix Trie (dict tree)','O(len(word)) lookup','Match secret prefixes']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 50 Conclusion: Halfway Milestone — Security by Design',sub:'Never rely on prompt politeness for access control or data privacy',cards:[
   ['1. Scrub Before Egress','Mask PII and secrets at the gateway before calling external LLMs or logging.'],
   ['2. Least Privilege','Enforce document ACLs before RAG and require HITL for destructive tools.'],
   ['3. Red Team in CI','Measure Attack Success Rate continuously alongside functional accuracy.'],
   ['4. Next Step (Day 51)','Build data & feedback flywheels: online evals, active learning, and drift detection.']
  ]}
 ],
 d51:[
  {main:1,t:'flow',cap:'Production Data & Feedback Flywheel',n:[['Scrubbed Traces','Prompt + docs + reply'],['Signals','Edits, retries, 👍/👎'],['Online Evals','Async 5% sample + drift'],['Active Learning','Upgrade golden + SFT/DPO']],e:[['Scrubbed Traces','Signals'],['Signals','Online Evals'],['Online Evals','Active Learning']]},
  {at:'3 ·',t:'cmp',cap:'Explicit Ratings vs Implicit Behavioral Signals',L:{h:'Explicit (👍/👎)',b:['<2% user click rate','Skewed toward angry outliers','Zero context on what failed']},R:{h:'Implicit + Online Sample',b:['~100% coverage (edits, retries)','Async 5% LLM judge off hot path','Feeds active learning curation']}},
  {at:'7 ·',t:'mindmap',cap:'Day 51 Mind Map: Data & Feedback Flywheels',root:'Data Flywheel',branches:[
   {t:'Signals',items:['User edit distance','Immediate re-asks','Escalation & 👍/👎']},
   {t:'Online Evals',items:['Async 2–10% sample','Faithfulness & schema','Zero live latency cost']},
   {t:'Drift & Curation',items:['Embedding/refusal drift','Pin model snapshots','Active learning labels']},
   {t:'DSA Pattern',items:['Reservoir Sampling','O(n) time, O(k) RAM','Uniform stream sample']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 51 Conclusion: Turn Traffic Into a Quality Moat',sub:'Implicit signals, async sampled evals, and active learning compound accuracy over time',cards:[
   ['1. Capture Implicitly','Measure edits, retries, and escalations instead of waiting for thumbs-down clicks.'],
   ['2. Sample Off-Path','Run LLM-as-judge asynchronously on a uniform sample so users pay zero latency.'],
   ['3. Lock Every Fix','Promote active-learning failures into permanent golden regression tests.'],
   ['4. Next Step (Day 52)','Model AI unit economics, token multipliers, and Build vs. Buy TCO.']
  ]}
 ],
 d52:[
  {main:1,t:'flow',cap:'AI Unit Economics & Build vs Buy Flow',n:[['Token Math','Cached + fresh + out × turns'],['Outcome Cost','Include retries & escalations'],['Cost Levers','Prefix cache + mini router'],['TCO Decision','API vs GPU utilization']],e:[['Token Math','Outcome Cost'],['Outcome Cost','Cost Levers'],['Cost Levers','TCO Decision']]},
  {at:'3 ·',t:'cmp',cap:'Pay-Per-Token API vs Self-Hosted GPU TCO',L:{h:'Pay-Per-Token API',b:['$0 cost when traffic is idle','Zero GPU SRE maintenance','Best for bursty or early apps']},R:{h:'Self-Hosted vLLM Cluster',b:['Fixed 24/7 GPU + ops TCO','Wins at high steady utilization','Full data residency & custom LoRA']}},
  {at:'7 ·',t:'mindmap',cap:'Day 52 Mind Map: AI Economics & Build vs Buy',root:'AI Unit Economics',branches:[
   {t:'Cost Accounting',items:['$/resolved outcome','Output 3–10× input price','Multi-turn multiplier']},
   {t:'Quick Wins',items:['Prompt prefix caching','Mini-model routing','Concise JSON schemas']},
   {t:'Build vs Buy',items:['Realistic GPU utilization','Buy commodity infra','Own evals & flywheel']},
   {t:'DSA Pattern',items:['0/1 Knapsack (1D DP)','Backward budget loop','O(n · B) max ROI']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 52 Conclusion: Optimize Cost Per Resolved Outcome',sub:'Cheap models that fail and escalate destroy ROI—measure the full loop',cards:[
   ['1. Outcome Over Token','Track $/resolved ticket including retries and human escalations.'],
   ['2. Cache & Route First','Prefix caching and mini-model routing cut 60–80% cost in one day.'],
   ['3. Honest TCO Math','Factor in realistic GPU utilization and SRE time before self-hosting.'],
   ['4. Next Step (Day 53)','Master the 45-minute End-to-End AI System Design Interview blueprint.']
  ]}
 ],
 d53:[
  {main:1,t:'flow',cap:'45-Minute AI System Design Clock',n:[['0–5m Clarify','QPS, TTFT, PII, ACLs'],['5–10m Math','Peak QPS, RAM, $/mo'],['10–22m Map','DLP → Cache → RAG/Breaker'],['22–45m Zoom','2 deep dives + flywheel']],e:[['0–5m Clarify','5–10m Math'],['5–10m Math','10–22m Map'],['10–22m Map','22–45m Zoom']]},
  {at:'3 ·',t:'cmp',cap:'Junior vs Senior AI System Design Answers',L:{h:'Junior Approach',b:['Jumps straight into drawing boxes','Says "add a Vector DB" vaguely','Skips latency, cost & failure modes']},R:{h:'Senior Blueprint (CMADF)',b:['Clarifies SLAs & does QPS/RAM math','Draws DLP, ACLs, Cache & Breaker','Closes with CI evals & flywheel']}},
  {at:'7 ·',t:'mindmap',cap:'Day 53 Mind Map: AI System Design Mastery',root:'AI System Design (45m)',branches:[
   {t:'Clarify & Math',items:['86,400 s/day ≈ 10⁵ s','1536d × 4B ≈ 6 KB/vec','TTFT & p95 budgets']},
   {t:'Core Pipeline',items:['DLP + LRU/prefix cache','Hybrid RAG + pre-ACL','Circuit breaker fallback']},
   {t:'Deep Dives',items:['Chunking/rerank latency','vLLM PagedAttention','Agent HITL & evals']},
   {t:'DSA Pattern',items:['LRU Cache (OrderedDict)','move_to_end + popitem','O(1) get & put']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 53 Conclusion: Design With Numbers & Failure Modes',sub:'Follow Clarify → Math → Architecture → Deep Dives → Flywheel in every interview',cards:[
   ['1. Anchor With Math','30 seconds of QPS, RAM, and $/mo math grounds every box you draw.'],
   ['2. Show Failure Paths','Circuit breakers, 429 backpressure, and pre-RAG ACLs prove production rigor.'],
   ['3. Close the Loop','Always finish with CI eval gates, red teaming, and online feedback flywheels.'],
   ['4. Next Step (Day 54)','Recap Week 8 and build Project 7: Production-Hardened Capstone.']
  ]}
 ],
 d54:[
  {main:1,t:'flow',cap:'Project 7 Production-Hardened Capstone',n:[['DLP + 429 Guard','Scrub PII + Semaphore'],['Scoped Retrieval','Cache + per-tenant ACL'],['Region Failover','Primary → Backup breaker'],['Cost + Flywheel','$/task + /feedback + CI']],e:[['DLP + 429 Guard','Scoped Retrieval'],['Scoped Retrieval','Region Failover'],['Region Failover','Cost + Flywheel']]},
  {at:'Part B',t:'cmp',cap:'Demo Prototype vs Production-Hardened Capstone',L:{h:'Demo Prototype',b:['Raw prompts logged with PII','Crashes under burst concurrency','Single-region endpoint only']},R:{h:'Project 7 Capstone',b:['Pre-egress Presidio DLP scrub','Bounded 429 Retry-After guard','Multi-region failover + cost + CI']}},
  {at:'Memory hooks',t:'mindmap',cap:'Day 54 Mind Map: Project 7 Capstone Architecture',root:'Project 7 Capstone',branches:[
   {t:'Ingress Safety',items:['Pre-egress PII scrub','Semaphore 429 guard','Tenant ACL filtering']},
   {t:'Resilience',items:['Primary → Backup region','Circuit breaker tests','MockTransport chaos']},
   {t:'Ops & Flywheel',items:['Per-tenant USD ledger','POST /feedback endpoint','Red-team pytest suite']},
   {t:'DSA Pattern',items:['Topological Sort (Kahn)','indegree + min-heap','Cycle detection']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 54 Conclusion: Production Capstone Built',sub:'Combining security, backpressure, failover, unit economics, and feedback in one service',cards:[
   ['1. Scrub at Ingress','Keep PII out of both external LLM requests and internal telemetry spans.'],
   ['2. Shed Load Early','Bounded semaphores + 429 Retry-After protect downstream GPUs and DBs.'],
   ['3. Automate Proof','Run red-team probes and simulated region failover on every CI commit.'],
   ['4. Next Step (Day 55)','Execute chaos/ASR drills, publish unit economics, ship v1.0 & Week 8 Prep.']
  ]}
 ],
 d55:[
  {main:1,t:'flow',cap:'Project 7 Day 2 Shipping Pipeline',n:[['Chaos Drill','Fault primary → RTO < 1s'],['Red-Team ASR','Score 15+ OWASP probes'],['Unit Economics','Publish $/1k tasks'],['Ship v1.0','Docker + CI + README']],e:[['Chaos Drill','Red-Team ASR'],['Red-Team ASR','Unit Economics'],['Unit Economics','Ship v1.0']]},
  {at:'3 ·',t:'cmp',cap:'Unverified Claims vs Verified v1.0 Scorecard',L:{h:'Unverified Repo',b:['"Secure & highly available" text','No failover test in CI','No cost per 1k requests']},R:{h:'Verified Project 7 (v1.0)',b:['MockTransport chaos drill passes','Measured red-team ASR %','$/1k tasks & p95 table in README']}},
  {at:'7 ·',t:'mindmap',cap:'Day 55 Mind Map: Ship Capstone & Week 8 Prep',root:'Ship Project 7 (v1.0)',branches:[
   {t:'Verification',items:['Chaos failover < 1 s','Red-team ASR scorecard','Unit-cost table ($/1k)']},
   {t:'Release',items:['Non-root slim Docker','GitHub Actions CI gate','Architecture README v1.0']},
   {t:'Week 8 Prep',items:['5 Technical Q&As','1 HR ownership story','45s Staff pitch']},
   {t:'DSA Pattern',items:['Dijkstra Shortest Path','Min-heap + lazy skip','O((V+E) log V)']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 55 Conclusion: Project 7 v1.0 Shipped & Week 8 Complete',sub:'From prototype to chaos-tested, red-teamed, cost-attributed production flagship',cards:[
   ['1. Prove Resilience','Chaos drills in CI verify your failover path never suffers silent bit-rot.'],
   ['2. Quantify Safety & Cost','Report red-team ASR and $/1k tasks right beside your architecture diagram.'],
   ['3. Week 8 Ready','Master scaling, OWASP Top 10, flywheels, unit economics, and CMADF design.'],
   ['4. Next Week (Week 9)','Read & implement AI research papers, contribute to OSS, and run mock interviews.']
  ]}
 ],
 d56:[
  {main:1,t:'flow',cap:'3-Pass Paper Reading & PyTorch Reproduction',n:[['Pass 1 (10m)','Abstract, figs, tables'],['Pass 2 (45m)','Equations + (B,T,D) shapes'],['Pass 3 (Code)','<60-line nn.Module'],['Verify','Overfit 1 batch + ablation']],e:[['Pass 1 (10m)','Pass 2 (45m)'],['Pass 2 (45m)','Pass 3 (Code)'],['Pass 3 (Code)','Verify']]},
  {at:'3 ·',t:'cmp',cap:'Naive Linear Reading vs 3-Pass Paper Method',L:{h:'Naive Page 1→20 Read',b:['Gets stuck on dense proofs early','Skips tensor shape contracts','Zero code or gradient check']},R:{h:'3-Pass + Minimal PyTorch',b:['Filters weak papers in 10 min','Annotates (B, T, D) on every op','Overfits 1 batch + matches 1e-5']}},
  {at:'7 ·',t:'mindmap',cap:'Day 56 Mind Map: Reading & Implementing Papers',root:'AI Paper Mastery',branches:[
   {t:'3-Pass Method',items:['Pass 1: 10m bird’s-eye','Pass 2: methods & figs','Pass 3: re-implement']},
   {t:'PyTorch Hygiene',items:['Annotate (B, T, D) shapes','Avoid silent broadcasting','torch.allclose(1e-5)']},
   {t:'Verification',items:['Overfit 1 tiny batch','Check non-zero grads','Reproduce ablation delta']},
   {t:'DSA Pattern',items:['Edit Distance (2D/1D DP)','Insert, delete, replace','O(m·n) time, O(n) space']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 56 Conclusion: Turn arXiv PDFs Into Working Code',sub:'Filter fast with Pass 1, track shapes on Pass 2, and prove gradients on 1 batch',cards:[
   ['1. Filter in 10 Min','Use Pass 1 (abstract, figures, ablations) before investing hours.'],
   ['2. Track Every Shape','Comment (B, T, D) beside matmuls so broadcasting bugs cannot hide.'],
   ['3. Overfit 1 Batch','Confirm loss drops to zero on 4 examples before scaling up training.'],
   ['4. Next Step (Day 57)','Explore Speculative Decoding, GQA KV compression, and FlashAttention.']
  ]}
 ],
 d57:[
  {main:1,t:'flow',cap:'Speculative Decoding Draft & Parallel Verify',n:[['Draft Model','Tiny 0.5B proposes K=5'],['Target Verify','70B checks K+1 in 1 pass'],['Accept Prefix','Lossless rejection rule'],['Resample','Exact target distribution']],e:[['Draft Model','Target Verify'],['Target Verify','Accept Prefix'],['Accept Prefix','Resample']]},
  {at:'3 ·',t:'cmp',cap:'Standard Autoregressive Decode vs Speculative + GQA',L:{h:'Standard Decode (MHA)',b:['Reads 100% weights per 1 token','Huge per-head KV cache VRAM','N×N matrix thrashing HBM']},R:{h:'Speculative + GQA + Flash',b:['Verifies K tokens in 1 weight read','GQA shrinks KV VRAM 4–8×','FlashAttention tiles in SRAM']}},
  {at:'7 ·',t:'mindmap',cap:'Day 57 Mind Map: Inference Frontier',root:'Inference Frontier',branches:[
   {t:'Speculative Decoding',items:['Tiny draft + 70B verify','Lossless distribution','2–3× tokens/sec lift']},
   {t:'KV Compression',items:['GQA shared K/V heads','4–8× smaller KV cache','Longer 128k contexts']},
   {t:'IO-Aware Attention',items:['FlashAttention SRAM tiling','Exact softmax output','No N×N HBM write']},
   {t:'DSA Pattern',items:['LIS in O(n log n)','tails + bisect_left','Greedy smaller tails']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 57 Conclusion: Break the Memory-Bandwidth Wall',sub:'Speculative decoding, GQA, and FlashAttention accelerate decode without losing quality',cards:[
   ['1. Reuse Weight Reads','Speculative decoding verifies K draft tokens in one parallel target pass.'],
   ['2. Shrink KV Cache','GQA shares Key/Value heads across Q groups to unlock higher batching.'],
   ['3. Tile in SRAM','FlashAttention computes exact attention without HBM N×N round-trips.'],
   ['4. Next Step (Day 58)','Master Context Engineering, long-horizon agent memory, and compaction.']
  ]}
 ],
 d58:[
  {main:1,t:'flow',cap:'Long-Horizon Agent Context & Compaction Loop',n:[['Static Prefix','Cacheable rules + tools'],['Offload Logs','Save raw >4KB to disk'],['Compact Turns','Summarize old · keep K raw'],['Memory Tiers','Semantic/Episodic/Procedural']],e:[['Static Prefix','Offload Logs'],['Offload Logs','Compact Turns'],['Compact Turns','Memory Tiers']]},
  {at:'3 ·',t:'cmp',cap:'Raw 1M Dumping Ground vs Context Engineering',L:{h:'Dump Everything Raw',b:['50KB logs flood attention','Context rot drops accuracy','Rewriting top breaks cache']},R:{h:'Context Engineering (OCSM)',b:['Offload logs + keep pointer','Compact old, keep recent K raw','Subagents isolate noisy search']}},
  {at:'7 ·',t:'mindmap',cap:'Day 58 Mind Map: Context Engineering & Memory',root:'Context Engineering',branches:[
   {t:'Lean Context',items:['Fight context rot','Offload >4KB tool outputs','Subagent isolation']},
   {t:'Compaction',items:['Summarize older turns','Keep recent K raw','Keep static prefix cached']},
   {t:'Memory Tiers',items:['Semantic (facts)','Episodic (past runs)','Procedural (rules/skills)']},
   {t:'DSA Pattern',items:['Merge Intervals','Sort by start O(n log n)','Greedy end = max(end, e)']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 58 Conclusion: Treat Context Like Scarce RAM',sub:'Offload bulky outputs, compact old turns, and separate agent memory tiers',cards:[
   ['1. Offload Raw Bloat','Write 10k-line tool logs to disk and keep only a summary + pointer.'],
   ['2. Compact Smartly','Summarize older history after the static prefix so prompt caches stay hot.'],
   ['3. Tier Long Memory','Separate Semantic facts, Episodic runs, and Procedural rules cleanly.'],
   ['4. Next Step (Day 59)','Contribute to Open-Source AI repos with surgical MREs and regression tests.']
  ]}
 ],
 d59:[
  {main:1,t:'flow',cap:'Surgical Open-Source AI Contribution Flow',n:[['Scoped Issue','Good first issue / bug'],['Trace via tests/','rg + pytest -k path'],['Failing Test','Reproduce bug cleanly'],['Fix + Ruff + PR','Minimal diff + proof']],e:[['Scoped Issue','Trace via tests/'],['Trace via tests/','Failing Test'],['Failing Test','Fix + Ruff + PR']]},
  {at:'3 ·',t:'cmp',cap:'Noisy Drive-By PR vs Surgical Maintainer-Friendly PR',L:{h:'Noisy Unfocused PR',b:['Reformats 40 unrelated files','No MRE or regression test','Fails ruff/pytest in CI']},R:{h:'Surgical PR (MTRD)',b:['15-line MRE + failing test first','Minimal scoped diff (<200 lines)','Passes pytest + ruff + clear proof']}},
  {at:'7 ·',t:'mindmap',cap:'Day 59 Mind Map: Open-Source AI Contributions',root:'OSS AI Contributions',branches:[
   {t:'Codebase Navigation',items:['Read pyproject & CONTRIBUTING','Trace tests/ with rg','Run pytest -k target']},
   {t:'Bug & Test Discipline',items:['15-line MRE script','Failing-then-passing test','No private keys/data']},
   {t:'PR Hygiene',items:['ruff / mypy clean','Zero drive-by edits','Before/after CLI proof']},
   {t:'DSA Pattern',items:['Word Break 1D DP','set(word_dict) O(1)','dp[j] and s[j:i] in words']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 59 Conclusion: Ship Merge-Ready Open-Source PRs',sub:'Navigate via tests, prove bugs with MREs, and keep diffs surgical',cards:[
   ['1. Read Tests First','Unit tests reveal real inputs, mocks, and invariants faster than browsing src/.'],
   ['2. Test Before Fix','A failing-then-passing regression test gives maintainers instant confidence.'],
   ['3. Keep Diffs Clean','Run ruff + pytest and avoid unrelated formatting so PRs merge fast.'],
   ['4. Next Step (Day 60)','Polish your AI portfolio with 60s demos, Mermaid diagrams, and case studies.']
  ]}
 ],
 d60:[
  {main:1,t:'flow',cap:'High-Signal 30-Second Portfolio README',n:[['60s Demo + Hook','Show live app above fold'],['Mermaid Diagram','Gateway, RAG/Agent, Eval'],['Eval & Cost Table','Recall, p95, $/1k, ASR'],['Quickstart + Pin','2 commands + top 4 repos']],e:[['60s Demo + Hook','Mermaid Diagram'],['Mermaid Diagram','Eval & Cost Table'],['Eval & Cost Table','Quickstart + Pin']]},
  {at:'3 ·',t:'cmp',cap:'Generic "AI Chatbot" Repo vs High-Signal Case Study',L:{h:'Low-Signal Repo',b:['"Built an AI chatbot" text','Zero architecture diagram','No eval, latency, or cost data']},R:{h:'High-Signal Case Study',b:['60s demo GIF + Mermaid diagram','Before/after evals + p95 + $/1k','Trade-offs + 2-cmd quickstart']}},
  {at:'7 ·',t:'mindmap',cap:'Day 60 Mind Map: Portfolio Polish & Case Studies',root:'Portfolio Polish',branches:[
   {t:'Above the Fold',items:['1-line problem hook','60-second demo GIF/Loom','Mermaid diagram-as-code']},
   {t:'Proof & Trade-offs',items:['Eval accuracy delta','p95 latency & $/1k tasks','Alternatives rejected']},
   {t:'Profile Curation',items:['2-cmd offline pytest','Pin top 3–4 flagships','Hide noisy tutorial forks']},
   {t:'DSA Pattern',items:['Monotonic Deque','Store indices in deque','O(n) sliding window max']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 60 Conclusion: Package Engineering Proof in 30 Seconds',sub:'Great demos, Mermaid diagrams, and quantified evals turn repos into interviews',cards:[
   ['1. Show, Don’t Tell','Lead with a 60-second demo and Mermaid architecture diagram above the fold.'],
   ['2. Quantify Impact','Include real before/after evals, p95 latency, $/1k cost, and red-team ASR.'],
   ['3. Pin Your Best 4','Curate your GitHub profile around 3–4 reproducible flagship systems.'],
   ['4. Next Step (Day 61)','Recap Week 9 and build Project 8: Paper Reproduction & Portfolio Polish.']
  ]}
 ],
 d61:[
  {main:1,t:'flow',cap:'Project 8 Paper + GraphRAG Pipeline',n:[['PyTorch Layer','Shape-checked my_sdpa'],['Reference Check','torch.allclose(1e-5)'],['Triple Extract','Pydantic → NetworkX'],['2-Hop Eval','Vector vs GraphRAG']],e:[['PyTorch Layer','Reference Check'],['Reference Check','Triple Extract'],['Triple Extract','2-Hop Eval']]},
  {at:'Part B',t:'cmp',cap:'Vector-Only RAG vs Hybrid GraphRAG',L:{h:'Vector-Only RAG',b:['1-hop keyword/semantic match','Misses A → B → C bridges','Fastest for direct facts']},R:{h:'Hybrid GraphRAG (Project 8)',b:['2-hop NetworkX ego subgraph','Connects entities across docs','Higher multi-hop recall']}},
  {at:'Memory hooks',t:'mindmap',cap:'Day 61 Mind Map: Paper + GraphRAG Prototype',root:'Project 8: Paper + GraphRAG',branches:[
   {t:'Paper Module',items:['(B, H, T, d) shapes','torch.allclose(1e-5)','Overfit 1 tiny batch']},
   {t:'GraphRAG',items:['Pydantic Triple schema','NetworkX DiGraph','2-hop ego + chunks']},
   {t:'Eval',items:['10 multi-hop queries','Vector vs GraphRAG','Track latency delta']},
   {t:'DSA Pattern',items:['3-Color DFS (0,1,2)','state == 1 → cycle!','O(V + E) directed check']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 61 Conclusion: Research + Multi-Hop Retrieval Built',sub:'Verified minimal PyTorch math paired with a 2-hop NetworkX GraphRAG pipeline',cards:[
   ['1. Numerical Proof','Check custom PyTorch modules against official ops with torch.allclose.'],
   ['2. Connect the Dots','Use Pydantic triples + 2-hop graph expansion to bridge disconnected chunks.'],
   ['3. Keep Citations','Include source text chunks alongside graph triples for grounded answers.'],
   ['4. Next Step (Day 62)','Export subgraph paths, publish benchmarks, ship v0.1 & Week 9 Prep.']
  ]}
 ],
 d62:[
  {main:1,t:'flow',cap:'Project 8 Day 2 Shipping Pipeline',n:[['Multi-Hop Eval','10+ queries benchmarked'],['Subgraph Export','A → B → C reasoning trail'],['Case Study README','60s demo + Mermaid'],['CI + Tag v0.1','pytest + ruff + pin']],e:[['Multi-Hop Eval','Subgraph Export'],['Subgraph Export','Case Study README'],['Case Study README','CI + Tag v0.1']]},
  {at:'3 ·',t:'cmp',cap:'Unbounded Graph Expansion vs 2-Hop Ego Subgraph',L:{h:'Unbounded 5-Hop Walk',b:['Pulls in half the graph','Floods context window','High latency & token bill']},R:{h:'Capped 2-Hop Ego Subgraph',b:['Focused A → B → C neighborhood','Clean readable triples','Fast & bounded context']}},
  {at:'7 ·',t:'mindmap',cap:'Day 62 Mind Map: Ship Project 8 & Week 9 Prep',root:'Ship Project 8 (v0.1)',branches:[
   {t:'GraphRAG Proof',items:['Vector vs GraphRAG table','Recall & +ms latency','2-hop Mermaid trail']},
   {t:'Repo Polish',items:['60-sec demo GIF','Offline pytest + ruff CI','Pin on GitHub']},
   {t:'Week 9 Prep',items:['5 Technical Q&As','1 HR learning story','45s Project 8 pitch']},
   {t:'DSA Pattern',items:['Grid Flood-Fill BFS','seen set on enqueue','O(R · C) islands']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 62 Conclusion: Project 8 Shipped & Week 9 Complete',sub:'Quantified GraphRAG + PyTorch paper repo ready for Staff Engineer review',cards:[
   ['1. Cap at 2 Hops','Ego subgraphs of radius 2 capture multi-hop links without context rot.'],
   ['2. Honest Trade-Offs','Report both recall gains and +ms latency overhead side by side.'],
   ['3. Week 9 Ready','Master 3-pass reading, Speculative/GQA/Flash, Context, and OSS PRs.'],
   ['4. Next Week (Week 10)','Dive into Production GraphRAG, A2A, GRPO Reasoning, and Browser Agents.']
  ]}
 ],
 d63:[
  {main:1,t:'flow',cap:'Production GraphRAG Local & Global Architecture',n:[['Entity Resolution','Merge aliases + chunk_id'],['Leiden Clusters','Precompute community summaries'],['Query Router','Local (entity) vs Global (theme)'],['Cited Synthesis','Subgraph + chunks → answer']],e:[['Entity Resolution','Leiden Clusters'],['Leiden Clusters','Query Router'],['Query Router','Cited Synthesis']]},
  {at:'3 ·',t:'cmp',cap:'Local GraphRAG vs Global GraphRAG',L:{h:'Local GraphRAG',b:['Seed entity → 2-hop Neo4j','Answers specific multi-hop links','Fast single-neighborhood query']},R:{h:'Global GraphRAG',b:['Map-reduce community summaries','Answers corpus-wide themes','Synthesizes 100% of docs']}},
  {at:'7 ·',t:'mindmap',cap:'Day 63 Mind Map: Knowledge Graphs & GraphRAG',root:'Production GraphRAG',branches:[
   {t:'Graph Hygiene',items:['Entity resolution','chunk_id provenance','Temporal valid_from/to']},
   {t:'Search Modes',items:['Local 2-hop Cypher','Global Leiden summaries','Hybrid + Vector search']},
   {t:'Security & Cost',items:['Parameterized $name Cypher','Reserve for high-value corpora','Cite source paragraphs']},
   {t:'DSA Pattern',items:['Unweighted BFS','seen on enqueue','Shortest hop distance']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 63 Conclusion: Connect Entities and Corpus Themes',sub:'Entity resolution + Local/Global GraphRAG + provenance unlock hard enterprise QA',cards:[
   ['1. Resolve Aliases','Merge duplicate entity names so multi-hop graph paths never fracture.'],
   ['2. Match Mode to Query','Use Local search for entity hops and Global summaries for corpus-wide themes.'],
   ['3. Parameterize & Cite','Use $param Cypher queries and attach chunk_id provenance to every edge.'],
   ['4. Next Step (Day 64)','Connect independent peer agents with the Agent-to-Agent (A2A) protocol.']
  ]}
 ],
 d64:[
  {main:1,t:'flow',cap:'A2A Discovery & Async Task Delegation',n:[['Agent Card','/.well-known/agent.json'],['tasks/send','Typed Message + task_id'],['Private MCP','Peer runs own tools + SSE'],['Artifacts','input-required → completed']],e:[['Agent Card','tasks/send'],['tasks/send','Private MCP'],['Private MCP','Artifacts']]},
  {at:'3 ·',t:'cmp',cap:'MCP (Agent ↔ Tools) vs A2A (Agent ↔ Agent)',L:{h:'MCP (Vertical)',b:['Connects 1 agent to tools/data','Stateless/short tool calls','JSON-RPC stdio / HTTP']},R:{h:'A2A (Horizontal)',b:['Connects peer agents across teams','Async multi-minute Task states','Opaque memory + typed artifacts']}},
  {at:'7 ·',t:'mindmap',cap:'Day 64 Mind Map: A2A Protocol & Interop',root:'A2A Protocol',branches:[
   {t:'Discovery & Auth',items:['/.well-known/agent.json','Skills & streaming flags','OAuth / mTLS auth']},
   {t:'Task Lifecycle',items:['submitted → working','input-required (HITL)','completed / failed']},
   {t:'Boundaries',items:['Opaque internal memory','Text/Data/File artifacts','max_hops loop guard']},
   {t:'DSA Pattern',items:['Clone Cyclic Graph','clones[u] before DFS','O(V + E) deep copy']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 64 Conclusion: Standardize Multi-Agent Handoffs',sub:'MCP equips each agent with tools; A2A lets independent agents collaborate safely',cards:[
   ['1. Vertical + Horizontal','Pair MCP for private tools with A2A for cross-service agent delegation.'],
   ['2. Keep Memory Opaque','Exchange typed artifacts via Agent Cards without leaking internal prompts.'],
   ['3. Guard Loops & Auth','Enforce OAuth/mTLS and max_hops limits on every A2A mesh.'],
   ['4. Next Step (Day 65)','Train reasoning models with Test-Time Compute and critic-free GRPO.']
  ]}
 ],
 d65:[
  {main:1,t:'flow',cap:'GRPO Post-Training With Verifiable Rewards',n:[['Sample Group G','Generate 8 reasoning traces'],['Verifiable Score','Unit tests / exact match'],['Group Advantage','(r_i - mean) / std'],['Policy Update','No critic! ~50% less VRAM']],e:[['Sample Group G','Verifiable Score'],['Verifiable Score','Group Advantage'],['Group Advantage','Policy Update']]},
  {at:'3 ·',t:'cmp',cap:'PPO Reinforcement Learning vs GRPO (RLVR)',L:{h:'PPO (4 Models)',b:['Policy + Reference + Reward + Critic','Critic doubles GPU VRAM','Vulnerable to reward hacking']},R:{h:'GRPO (Critic-Free)',b:['Normalizes G sampled rewards','~50% less VRAM than PPO','Verifiable unit-test/math rewards']}},
  {at:'7 ·',t:'mindmap',cap:'Day 65 Mind Map: Reasoning Models & GRPO',root:'Reasoning & GRPO',branches:[
   {t:'Test-Time Compute',items:['<think> search & backtrack','Hidden thinking token billing','Cap thinking budget']},
   {t:'GRPO Mechanics',items:['Group of G completions','(r - mean) / std baseline','Drops PPO value critic']},
   {t:'Verifiable Rewards',items:['pytest execution pass','Exact math / JSON format','Resists reward hacking']},
   {t:'DSA Pattern',items:['Evaluate RPN (Stack)','Pop b then a','int(a / b) trunc toward 0']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 65 Conclusion: Train Reasoning Without a Critic',sub:'GRPO + verifiable rewards + budgeted test-time compute unlock self-correcting SLMs',cards:[
   ['1. Drop the Critic','GRPO normalizes rewards across G completions to save ~50% RL VRAM.'],
   ['2. Verify Programmatically','Use deterministic unit tests, math, and schema checks to prevent reward hacking.'],
   ['3. Budget & Route','Route easy tasks to fast models and cap thinking tokens in production.'],
   ['4. Next Step (Day 66)','Build autonomous Browser & Computer-Use agents with self-correction loops.']
  ]}
 ],
 d66:[
  {main:1,t:'flow',cap:'Self-Correcting Browser Agent Loop',n:[['Observe UI','Accessibility tree + SoM'],['Typed Action','Pydantic click/fill/scroll'],['HITL Gate','Confirm risky submits'],['Verify & Retry','DOM changed? else re-plan']],e:[['Observe UI','Typed Action'],['Typed Action','HITL Gate'],['HITL Gate','Verify & Retry']]},
  {at:'3 ·',t:'cmp',cap:'Brittle Pixel Clicks vs Accessibility + Set-of-Mark',L:{h:'Raw HTML / Pixel x,y',b:['100KB HTML floods context','Breaks on window resize','Vulnerable to hidden CSS traps']},R:{h:'Accessibility Tree + SoM',b:['Compact semantic roles & IDs','Survives layout/zoom changes','Paired with domain allowlist']}},
  {at:'7 ·',t:'mindmap',cap:'Day 66 Mind Map: Browser & Computer-Use Agents',root:'Browser Agents',branches:[
   {t:'Grounding',items:['Accessibility tree','Set-of-Mark box IDs','Viewport screenshot']},
   {t:'Resilience',items:['Verify post-action DOM','Self-correction retry','max_steps loop guard']},
   {t:'Safety',items:['Ephemeral sandbox','Domain allowlist','HITL on pay/delete']},
   {t:'DSA Pattern',items:['Valid Parentheses Stack','Close → Open dict','O(n) LIFO match']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 66 Conclusion: Ground, Sandbox, and Verify Browser Agents',sub:'Prefer APIs when available; when using Playwright, ground with SoM + HITL',cards:[
   ['1. Compact Grounding','Combine Accessibility Trees with numbered Set-of-Mark screenshots.'],
   ['2. Self-Correct','Verify post-click state and cap retries with loop detection.'],
   ['3. Sandbox & HITL','Use isolated browsers, domain allowlists, and human approval on risky clicks.'],
   ['4. Next Step (Day 67)','Scale high-signal training data via verified synthetic pipelines.']
  ]}
 ],
 d67:[
  {main:1,t:'flow',cap:'Verified Synthetic Data (RFT) Pipeline',n:[['Seed Taxonomy','Topics × personas × edge cases'],['Sample N Traces','Teacher generates attempts'],['Sandbox Verifier','Run pytest / SQL / Pydantic'],['Dedup & Export','SFT pass + DPO pass/fail']],e:[['Seed Taxonomy','Sample N Traces'],['Sample N Traces','Sandbox Verifier'],['Sandbox Verifier','Dedup & Export']]},
  {at:'3 ·',t:'cmp',cap:'Unfiltered Synthetic Loop vs Verifier-Filtered RFT',L:{h:'Unfiltered LLM-on-LLM',b:['Causes model collapse','Amplifies subtle hallucinations','Repeats 15 cliché templates']},R:{h:'Verified RFT + Taxonomy',b:['Seeded across diverse axes','Filtered by unit tests/schemas','Yields SFT + DPO pairs']}},
  {at:'7 ·',t:'mindmap',cap:'Day 67 Mind Map: Synthetic Data & Self-Play',root:'Verified Synthetic Data',branches:[
   {t:'Diversity',items:['Stratified seed taxonomy','Persona & difficulty axes','MinHash deduplication']},
   {t:'Verification',items:['Isolated sandbox execution','pytest / SQL / Pydantic','Rejection sampling (RFT)']},
   {t:'Quality Guard',items:['Avoid model collapse','Decontaminate vs evals','Validate on human holdout']},
   {t:'DSA Pattern',items:['Constrained Backtracking','open < n, close < open','Prunes invalid states']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 67 Conclusion: Ground Synthetic Data in Deterministic Verifiers',sub:'Stratified seeds + sandbox execution + MinHash dedup prevent model collapse',cards:[
   ['1. Seed for Diversity','Vary topics, personas, and constraints before generating candidate traces.'],
   ['2. Verify in Sandboxes','Keep only traces that pass deterministic compilers, tests, or schemas.'],
   ['3. Test on Real Evals','Never rely solely on synthetic tests from the same teacher model.'],
   ['4. Next Step (Day 68)','Recap Week 10 and build Project 9: Hybrid GraphRAG + A2A Mesh.']
  ]}
 ],
 d68:[
  {main:1,t:'flow',cap:'Project 9 Hybrid GraphRAG + A2A Mesh',n:[['Agent Card','/.well-known/agent.json'],['A2A Task','Auth + hops_remaining'],['GraphRAG','Entity resolution + 2-hop'],['Artifacts','Cited DataPart + TextPart']],e:[['Agent Card','A2A Task'],['A2A Task','GraphRAG'],['GraphRAG','Artifacts']]},
  {at:'Part B',t:'cmp',cap:'Coupled Monolith vs A2A Specialist Mesh',L:{h:'Coupled Direct DB Calls',b:['Shares internal Neo4j schema','Hard to swap specialist models','No standard discovery']},R:{h:'A2A GraphRAG Mesh (Project 9)',b:['Discovers via Agent Card','Bearer auth + max_hops guard','Typed DataPart citations']}},
  {at:'Memory hooks',t:'mindmap',cap:'Day 68 Mind Map: Project 9 GraphRAG + A2A Mesh',root:'Project 9: A2A Mesh',branches:[
   {t:'A2A Server',items:['/.well-known/agent.json','POST /tasks/send','Bearer token auth']},
   {t:'GraphRAG Core',items:['Alias entity resolution','2-hop ego subgraph','DataPart chunk citations']},
   {t:'Safety',items:['hops_remaining guard','401 unauthorized tests','Opaque internal memory']},
   {t:'DSA Pattern',items:['Bipartite 2-Color BFS','color[v] = 1 - color[u]','No odd cycles']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 68 Conclusion: Project 9 A2A + GraphRAG Mesh Built',sub:'Decoupled multi-hop knowledge retrieval behind an authenticated A2A contract',cards:[
   ['1. Standard Discovery','Serve capabilities cleanly via /.well-known/agent.json.'],
   ['2. Guard the Mesh','Enforce bearer auth and hops_remaining limits on every delegation.'],
   ['3. Cite Structurally','Return typed DataPart source IDs alongside synthesized summaries.'],
   ['4. Next Step (Day 69)','Add X-Trace-Id, Docker Compose, benchmarks, ship v0.1 & Week 10 Prep.']
  ]}
 ],
 d69:[
  {main:1,t:'flow',cap:'Project 9 Day 2 Shipping Pipeline',n:[['X-Trace-Id','Propagate across A2A HTTP'],['Docker Compose','Both agents + /healthz'],['E2E Benchmark','p95 + citation recall'],['Ship v0.1','Sequence diagram + CI']],e:[['X-Trace-Id','Docker Compose'],['Docker Compose','E2E Benchmark'],['E2E Benchmark','Ship v0.1']]},
  {at:'3 ·',t:'cmp',cap:'Untraced Multi-Service vs Traceable A2A Compose',L:{h:'Unlinked Containers',b:['Separate unlinked logs','Startup race crashes','No HTTP client timeout']},R:{h:'Project 9 (v0.1)',b:['Shared X-Trace-Id header','service_healthy Compose boot','15s httpx timeout + CI']}},
  {at:'7 ·',t:'mindmap',cap:'Day 69 Mind Map: Ship Project 9 & Week 10 Prep',root:'Ship Project 9 (v0.1)',branches:[
   {t:'Observability & Ops',items:['X-Trace-Id propagation','Docker Compose healthchecks','Explicit httpx timeouts']},
   {t:'Release',items:['10-query recall benchmark','Mermaid sequenceDiagram','CI + tag v0.1']},
   {t:'Week 10 Prep',items:['5 Technical Q&As','1 HR integration story','45s Project 9 pitch']},
   {t:'DSA Pattern',items:['Kruskal MST','Sort edges + Union-Find','O(E log E) min cost']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 69 Conclusion: Project 9 Shipped & Week 10 Complete',sub:'Traceable, containerized A2A + GraphRAG mesh ready for production',cards:[
   ['1. Unified Traces','Propagate X-Trace-Id so multi-agent calls stitch into one timeline.'],
   ['2. Safe Boot & Timeouts','Use Compose healthchecks and explicit httpx timeouts on every peer call.'],
   ['3. Week 10 Ready','Master GraphRAG, A2A, GRPO, Browser Agents, and Synthetic Data Q&As.'],
   ['4. Next Week (Week 11)','Explore Vision-Language RAG, Code Agents, Edge AI, and GRPO Project 10.']
  ]}
 ],
 d70:[
  {main:1,t:'flow',cap:'Vision-Language Document RAG (ColPali)',n:[['PDF → PNG','Render pages directly'],['Patch Embeds','VLM visual tile vectors'],['MaxSim Match','Late-interaction page rank'],['VLM Answer','Top 3–5 PNGs + page cite']],e:[['PDF → PNG','Patch Embeds'],['Patch Embeds','MaxSim Match'],['MaxSim Match','VLM Answer']]},
  {at:'3 ·',t:'cmp',cap:'Traditional PDF OCR vs Vision-Language RAG',L:{h:'OCR + Text Chunking',b:['Shreds 2-column & table layouts','Drops chart bars & legends','Needs custom per-PDF heuristics']},R:{h:'Vision-Language RAG (ColPali)',b:['Embeds page images directly','Reads charts, tables & scans','MaxSim + binary quantization']}},
  {at:'7 ·',t:'mindmap',cap:'Day 70 Mind Map: Multimodal Document RAG',root:'Vision-Language RAG',branches:[
   {t:'Visual Indexing',items:['Render PDF pages as PNG','ColPali patch vectors','Binary quant (32× smaller)']},
   {t:'Retrieval',items:['MaxSim late interaction','Hybrid + BM25 for IDs','Cap top 3–5 pages']},
   {t:'Generation',items:['Pass PNGs straight to VLM','Cite page number & crop','Text RAG for plain MD']},
   {t:'DSA Pattern',items:['2D Matrix Binary Search','divmod(mid, C)','O(log(R · C)) search']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 70 Conclusion: Retrieve & Reason Over Visual PDFs',sub:'End of Month 3! Vision-Language RAG handles charts and tables OCR cannot',cards:[
   ['1. Skip Brittle OCR','Render PDF pages as images so charts, schematics, and tables stay intact.'],
   ['2. Compress Patches','Use MaxSim with binary quantization or two-stage retrieval to save RAM.'],
   ['3. Pick Right Tool','Use Vision RAG for visual PDFs and cheaper text RAG for plain Markdown.'],
   ['4. Next Step (Day 71 · Month 4)','Build sandboxed Code Generation Agents and SWE-Bench repair loops.']
  ]}
 ],
 d71:[
  {main:1,t:'flow',cap:'Sandboxed SWE-Bench Coding Agent Loop',n:[['Localize','AST symbols + rg'],['Repro Test','Run in isolated Docker'],['Patch Diff','Surgical search-replace'],['Verify Suite','PASS-to-PASS + ruff']],e:[['Localize','Repro Test'],['Repro Test','Patch Diff'],['Patch Diff','Verify Suite']]},
  {at:'3 ·',t:'cmp',cap:'Unsafe Host Execution vs Sandboxed Diff Agent',L:{h:'Unsafe Host Loop',b:['Runs code on host OS','Rewrites whole 500-line files','Pastes 5,000-line logs raw']},R:{h:'Sandboxed SWE-Bench Agent',b:['network_disabled=True container','Surgical search-replace diffs','Runs full regression + ruff']}},
  {at:'7 ·',t:'mindmap',cap:'Day 71 Mind Map: Code Agents & Sandboxes',root:'Code Agents (SWE-Bench)',branches:[
   {t:'Localization',items:['AST symbol map','rg + stack traces','2–3 target files']},
   {t:'Sandboxing',items:['Docker / E2B microVM','network_disabled=True','CPU/RAM/time caps']},
   {t:'Edit & Verify',items:['Search-replace diffs','FAIL-to-PASS + PASS-to-PASS','Max 5 repair turns']},
   {t:'DSA Pattern',items:['Monotonic Decreasing Stack','Pop while st[-1] < t','O(n) next_warmer']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 71 Conclusion: Sandboxed, Test-Driven Code Agents',sub:'Localize cleanly, patch surgically, and verify inside network-off containers',cards:[
   ['1. Sandbox Always','Never run LLM-generated code or tests on your host OS.'],
   ['2. Surgical Diffs','Use search-replace patches instead of rewriting entire files.'],
   ['3. Full Regression','Verify both the new repro test and existing tests within a step cap.'],
   ['4. Next Step (Day 72)','Run quantized 1B–8B SLMs on-device with llama.cpp, MLX, and WebGPU.']
  ]}
 ],
 d72:[
  {main:1,t:'flow',cap:'Hybrid On-Device + Cloud AI Architecture',n:[['Device Check','RAM + Metal/WebGPU'],['Local SLM','1B–4B Q4_K_M ($0)'],['Complexity Gate','Simple/private? stay local'],['Cloud Escalation','PII scrubbed → frontier']],e:[['Device Check','Local SLM'],['Local SLM','Complexity Gate'],['Complexity Gate','Cloud Escalation']]},
  {at:'3 ·',t:'cmp',cap:'Cloud-Only API vs Hybrid Local-Cloud',L:{h:'Cloud-Only API',b:['Per-token API bill','Requires internet connection','Data leaves user device']},R:{h:'Hybrid Local + Cloud (ZGWH)',b:['$0 marginal cost for 70% tasks','Works offline in GGUF/WebGPU','Local PII scrub before cloud']}},
  {at:'7 ·',t:'mindmap',cap:'Day 72 Mind Map: Edge & On-Device AI',root:'Edge & On-Device AI',branches:[
   {t:'Runtimes',items:['llama.cpp / GGUF Q4_K_M','MLX / CoreML (Apple)','WebGPU (in-browser)']},
   {t:'Memory Math',items:['8B FP16 (~16GB) vs Q4 (~5GB)','Leave OS + KV headroom','Unified memory bandwidth']},
   {t:'Hybrid Router',items:['Local intent & PII scrub','Cloud fallback for hard tasks','Unified /v1 base_url']},
   {t:'DSA Pattern',items:['Min Stack','Push (val, running_min)','O(1) push/pop/top/min']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 72 Conclusion: Private, Offline, Zero-Cost Edge AI',sub:'Quantized SLMs handle 70% of tasks locally while cloud APIs cover the hard tail',cards:[
   ['1. Budget Unified RAM','Use Q4_K_M GGUF (~5 GB for 8B) so OS and KV cache never swap.'],
   ['2. Pick the Runtime','Use llama.cpp for desktop, MLX for Mac, and WebGPU for zero-install web.'],
   ['3. Route Hybridly','Run PII redaction and simple tasks locally before escalating hard queries.'],
   ['4. Next Step (Day 73)','Build multi-stage real-time personalization and Two-Tower retrieval.']
  ]}
 ],
 d73:[
  {main:1,t:'flow',cap:'Multi-Stage Personalized Retrieval Funnel',n:[['Decayed Profile','exp(-λ·age) + session'],['Two-Tower ANN','10M items → 200 in 10ms'],['Rules & Cold-Start','ACLs + trending fallback'],['Rerank + MMR','Top 10 diverse results']],e:[['Decayed Profile','Two-Tower ANN'],['Two-Tower ANN','Rules & Cold-Start'],['Rules & Cold-Start','Rerank + MMR']]},
  {at:'3 ·',t:'cmp',cap:'Single-Stage LLM Rank vs Two-Stage Funnel',L:{h:'Single-Stage Heavy Rank',b:['Cannot scan 10M items','Ignores stale click decay','Shows 10 duplicate items']},R:{h:'Two-Tower + Rerank + MMR',b:['10ms ANN narrows to 200','Exponential recency decay','MMR diversity + exploration']}},
  {at:'7 ·',t:'mindmap',cap:'Day 73 Mind Map: Real-Time Personalization',root:'Personalization Funnel',branches:[
   {t:'Retrieval',items:['Two-Tower User/Item','Pre-indexed ANN vectors','~10ms for 10M items']},
   {t:'Signals',items:['Exponential time decay','Real-time session intent','Cold-start fallbacks']},
   {t:'Ranking & Diversity',items:['Cross-encoder top 200','MMR novelty balance','5–10% exploration slots']},
   {t:'DSA Pattern',items:['Size-k Min-Heap','Evict if len > k','O(n log k) Kth largest']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 73 Conclusion: Fast, Fresh, Diverse Personalization',sub:'Two-Tower ANN + recency decay + MMR scale to millions of items in milliseconds',cards:[
   ['1. Funnel for Speed','Use Two-Tower ANN to narrow millions down to 200 before heavy reranking.'],
   ['2. Decay Old Clicks','Apply exponential time-decay and blend real-time session intent.'],
   ['3. Avoid Bubbles','Enforce ACL/stock filters early and add MMR diversity + exploration.'],
   ['4. Next Step (Day 74)','Design trustworthy AI product UX with typed SSE, citations, and Undo.']
  ]}
 ],
 d74:[
  {main:1,t:'flow',cap:'Trustworthy Streaming AI Product UX',n:[['Optimistic UI','Instant msg + Abort btn'],['Typed SSE','status → token → citation'],['Inline [1]','Open exact source excerpt'],['Diff / Undo','Reversible edits + flywheel']],e:[['Optimistic UI','Typed SSE'],['Typed SSE','Inline [1]'],['Inline [1]','Diff / Undo']]},
  {at:'3 ·',t:'cmp',cap:'Opaque Spinner Chat vs Trustworthy Streaming UX',L:{h:'Opaque Chatbot UI',b:['Blank spinner for 6 seconds','Unlinked claims or no sources','Silent destructive overwrites']},R:{h:'Product-Engineered AI UX',b:['Typed SSE status steps','Clickable [1] excerpt spans','Progressive disclosure + Undo']}},
  {at:'7 ·',t:'mindmap',cap:'Day 74 Mind Map: AI Product Engineering UX',root:'Trustworthy AI UX',branches:[
   {t:'Streaming',items:['Optimistic message UI','Typed SSE status/token','AbortController cancel']},
   {t:'Transparency',items:['Clickable [1] excerpts','Progressive disclosure pill','Calibrated abstention']},
   {t:'Control & Signals',items:['Diff preview + Undo','Zero-friction edit logging','Graceful Markdown stream']},
   {t:'DSA Pattern',items:['Task Scheduler Greedy','(max_f-1)*(n+1) + num_max','O(T) cooldown math']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 74 Conclusion: UX Turns Model Capability Into User Trust',sub:'Typed SSE status, clickable citations, and reversible drafts make AI feel fast and safe',cards:[
   ['1. Cut Perceived Wait','Stream typed SSE status events and provide a 1-click Stop/Abort button.'],
   ['2. Prove Every Claim','Link [1] citations directly to source excerpts and abstain honestly when unsure.'],
   ['3. Keep Edits Reversible','Use Diff Previews and Undo instead of silent destructive overwrites.'],
   ['4. Next Step (Day 75)','Recap Week 11 and build Project 10: GRPO Reasoning SLM + Reward Harness.']
  ]}
 ],
 d75:[
  {main:1,t:'flow',cap:'Project 10 GRPO Reasoning SLM Pipeline',n:[['Verifiable Data','300 train + 100 holdout'],['Unit-Test Rewards','format + exact/pytest'],['Baseline Eval','Untuned 1.5B/3B pass@1'],['GRPO + LoRA','G=4..8 → re-eval lift']],e:[['Verifiable Data','Unit-Test Rewards'],['Unit-Test Rewards','Baseline Eval'],['Baseline Eval','GRPO + LoRA']]},
  {at:'Part B',t:'cmp',cap:'Untuned 1.5B/3B SLM vs GRPO-Tuned Reasoning SLM',L:{h:'Untuned Base SLM',b:['Guesses without <think> steps','Inconsistent <answer> format','Lower pass@1 on multi-step']},R:{h:'GRPO + Verifiable Rewards',b:['Learns step-by-step verification','Consistent <think> + <answer>','Higher holdout pass@1']}},
  {at:'Memory hooks',t:'mindmap',cap:'Day 75 Mind Map: Project 10 GRPO Reasoning SLM',root:'Project 10: GRPO SLM',branches:[
   {t:'Rewards',items:['format_reward (<think>)','exact_answer / pytest','Unit-test rewards.py first']},
   {t:'Training',items:['trl.GRPOTrainer + LoRA','num_generations >= 4','Watch completion length']},
   {t:'Evaluation',items:['100-item holdout','Untuned vs GRPO pass@1','Avg thinking tokens']},
   {t:'DSA Pattern',items:['Coin Change 1D DP','Forward loop x = c..amt','Unlimited coin reuse']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 75 Conclusion: Project 10 GRPO Harness Built',sub:'Verified reward functions + critic-free GRPO + LoRA on a single GPU',cards:[
   ['1. Test Rewards First','Unit-test format and correctness rewards in Python before burning GPU hours.'],
   ['2. Group Variance','Set num_generations >= 4 with LoRA so GRPO trains cleanly on one GPU.'],
   ['3. Measure Both Axes','Track both holdout pass@1 accuracy and average thinking-token length.'],
   ['4. Next Step (Day 76)','Benchmark GRPO vs SFT, serve on vLLM, ship v0.1 & Week 11 Prep.']
  ]}
 ],
 d76:[
  {main:1,t:'flow',cap:'Project 10 Day 2 Shipping Pipeline',n:[['3-Way Eval','Base vs SFT vs GRPO'],['Parse Trace','Split <think> & <answer>'],['Cap Budget','Bound max_tokens latency'],['CI + v0.1','rewards.py pytest + Model Card']],e:[['3-Way Eval','Parse Trace'],['Parse Trace','Cap Budget'],['Cap Budget','CI + v0.1']]},
  {at:'3 ·',t:'cmp',cap:'Raw Unparsed Output vs Parsed + Budgeted Serving',L:{h:'Unparsed GRPO Output',b:['Leaks <think> tags to user','Uncapped reasoning blows latency','No SFT/Base baseline comparison']},R:{h:'Project 10 (v0.1)',b:['Clean <think> / <answer> split','Capped thinking token budget','Base vs SFT vs GRPO proof']}},
  {at:'7 ·',t:'mindmap',cap:'Day 76 Mind Map: Ship Project 10 & Week 11 Prep',root:'Ship Project 10 (v0.1)',branches:[
   {t:'Benchmarks & Serving',items:['Base vs SFT vs GRPO','vLLM /v1 + token cap','split_reasoning() parser']},
   {t:'Release',items:['Offline rewards.py CI','Model Card + curves','Tag v0.1 cleanly']},
   {t:'Week 11 Prep',items:['5 Technical Q&As','1 HR metrics story','45s Project 10 pitch']},
   {t:'DSA Pattern',items:['House Robber 1D DP','prev2, prev1 rolling','O(n) time, O(1) space']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 76 Conclusion: Project 10 Shipped & Week 11 Complete',sub:'Verifiable-reward GRPO model benchmarked, parsed, and served behind a token budget',cards:[
   ['1. 3-Way Proof','Compare Base vs. SFT vs. GRPO on accuracy and completion-token length.'],
   ['2. Clean UX Parsing','Split <think> reasoning from <answer> with graceful truncation fallback.'],
   ['3. Week 11 Ready','Master Vision RAG, Code Sandboxes, Edge SLMs, Personalization & UX Q&As.'],
   ['4. Next Week (Week 12)','Explore Distributed GPUs (DDP/FSDP/TP), Agent Evals, Governance & Coding Sprints.']
  ]}
 ],
 d77:[
  {main:1,t:'flow',cap:'Choosing Distributed GPU Parallelism',n:[['Fits 1 GPU?','DDP (split data batches)'],['Train OOM?','FSDP (shard weights + Adam)'],['Serve 70B?','Tensor Parallel (NVLink)'],['Multi-Node?','Pipeline + 3D Parallel']],e:[['Fits 1 GPU?','Train OOM?'],['Train OOM?','Serve 70B?'],['Serve 70B?','Multi-Node?']]},
  {at:'3 ·',t:'cmp',cap:'DDP vs FSDP vs Tensor Parallelism',L:{h:'DDP / FSDP (Training)',b:['DDP: full replica per GPU','FSDP: shards params + AdamW','Scales batch & model capacity']},R:{h:'Tensor Parallelism (Serving)',b:['Splits matrices inside each layer','Lowest latency for 70B+ vLLM','Requires fast intra-node NVLink']}},
  {at:'7 ·',t:'mindmap',cap:'Day 77 Mind Map: Distributed Training & Inference',root:'Distributed GPUs',branches:[
   {t:'Training',items:['DDP All-Reduce grads','FSDP / ZeRO-3 sharding','~16B/param AdamW math']},
   {t:'Serving',items:['vLLM --tensor-parallel-size','Intra-node NVLink only','Pipeline across nodes']},
   {t:'Optimization',items:['NCCL GPU-Direct backend','Activation checkpointing','Avoid TP over Ethernet']},
   {t:'DSA Pattern',items:['Prefix Sum + Hash Map','seen = {0: 1}','O(n) subarray sum = K']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 77 Conclusion: Match Parallelism to the Bottleneck',sub:'DDP for throughput, FSDP for huge training state, and TP over NVLink for fast 70B+ serving',cards:[
   ['1. Know Training VRAM','Mixed-precision AdamW needs ~16 bytes/param before activations—use FSDP when OOM.'],
   ['2. Serve With TP','Use Tensor Parallelism inside one NVLink node to cut 70B+ serving latency.'],
   ['3. Use NCCL Collectives','Keep high-frequency All-Reduce syncs off slow inter-node Ethernet links.'],
   ['4. Next Step (Day 78)','Evaluate multi-turn agents with pass^k reliability and state-based harnesses.']
  ]}
 ],
 d78:[
  {main:1,t:'flow',cap:'Deterministic Agentic Eval Harness',n:[['Seeded Sandbox','Reset DB snapshot per task'],['Run k Trials','Simulated user + mock tools'],['Assert Env State','DB diff + policy checks'],['Report pass^k','Accuracy vs cost/turns']],e:[['Seeded Sandbox','Run k Trials'],['Run k Trials','Assert Env State'],['Assert Env State','Report pass^k']]},
  {at:'3 ·',t:'cmp',cap:'Flattering pass@k vs Production pass^k',L:{h:'pass@k (Capability)',b:['>= 1 success in k tries','p=0.6 → pass@4 ≈ 97%','Hides multi-turn flakiness']},R:{h:'pass^k (Reliability)',b:['All k consecutive tries pass','p=0.6 → pass^4 ≈ 13%','True production bar']}},
  {at:'7 ·',t:'mindmap',cap:'Day 78 Mind Map: Agentic Evals (TAU / SWE)',root:'Agentic Evals',branches:[
   {t:'Metrics',items:['pass@k capability','pass^k reliability (p^k)','Pareto accuracy vs cost']},
   {t:'Harness Design',items:['Reset DB before each task','Simulated user + mocks','Pin seed & temp=0 in CI']},
   {t:'Grading',items:['Final DB state diff','Policy compliance rules','Turns & token budgets']},
   {t:'DSA Pattern',items:['Canonical Key + defaultdict','"".join(sorted(s))','O(N·K log K) anagrams']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 78 Conclusion: Grade Final State and Measure pass^k',sub:'Reliable agents require seeded sandboxes, state-based grading, and pass^k consistency',cards:[
   ['1. Measure Consistency','Track pass^k alongside pass@k so compounding step errors don’t hide.'],
   ['2. Grade Final State','Assert end-state DB diffs and policy rules rather than brittle tool-call strings.'],
   ['3. Normalize by Cost','Plot success rate against turns and tokens to pick Pareto-optimal designs.'],
   ['4. Next Step (Day 79)','Implement Enterprise Governance: EU AI Act tiers, lineage, and C2PA.']
  ]}
 ],
 d79:[
  {main:1,t:'flow',cap:'Enterprise AI Governance & Lineage Flow',n:[['Risk Tiering','Minimal / Transparency / High'],['Model & Data Card','Bias slices & limits'],['HITL + Disclosure','Meaningful human override'],['Sign Lineage','Snapshot + sha256 + C2PA']],e:[['Risk Tiering','Model & Data Card'],['Model & Data Card','HITL + Disclosure'],['HITL + Disclosure','Sign Lineage']]},
  {at:'3 ·',t:'cmp',cap:'Ad-Hoc AI Launch vs Governed Enterprise AI',L:{h:'Ungoverned Launch',b:['Floating model aliases','No prompt/eval lineage','Rubber-stamp HITL review']},R:{h:'Governed Enterprise AI',b:['EU AI Act risk classification','Immutable DecisionLineage','C2PA + fairness audit slices']}},
  {at:'7 ·',t:'mindmap',cap:'Day 79 Mind Map: Enterprise AI Governance',root:'AI Governance',branches:[
   {t:'Risk & Regulation',items:['EU AI Act risk tiers','High-Risk: HR/credit/med','NIST AI RMF / MRM']},
   {t:'Lineage & Cards',items:['Pinned model_snapshot','prompt_sha256 + eval_ver','Model & Data Cards']},
   {t:'Trust & Provenance',items:['Meaningful HITL override','Fairness/bias eval slices','C2PA & SynthID']},
   {t:'DSA Pattern',items:['Prefix × Suffix Products','Left pass × Right pass','O(n) zero-safe, no div']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 79 Conclusion: Bake Governance Into Every Release',sub:'Risk tiering, immutable lineage, and meaningful HITL make regulated AI auditable',cards:[
   ['1. Classify Risk Early','Identify High-Risk workflows (hiring, credit, medical) before architecture freeze.'],
   ['2. Pin Full Lineage','Log exact model_snapshot, prompt_sha256, and eval_version on every decision.'],
   ['3. Sign & Disclose','Attach C2PA/watermark provenance and clear AI disclosures for users.'],
   ['4. Next Step (Day 80)','Run Coding Sprint 1: Arrays, Hashing & Sliding Window under a 20-min clock.']
  ]}
 ],
 d80:[
  {main:1,t:'flow',cap:'20-Minute Coding Interview Execution Loop',n:[['Clarify (2m)','Edge cases & constraints'],['Match (3m)','Pattern + Big-O agreement'],['Code (10m)','Clean Pythonic helpers'],['Trace (5m)','Dry-run + boundary check']],e:[['Clarify (2m)','Match (3m)'],['Match (3m)','Code (10m)'],['Code (10m)','Trace (5m)']]},
  {at:'3 ·',t:'cmp',cap:'Silent Hacking vs Structured UMPC Interview',L:{h:'Silent Rush',b:['Skips empty/negative edge cases','Codes O(n²) when O(n) expected','Misses off-by-one bugs']},R:{h:'UMPC Sprint (Day 80)',b:['Aligns on Big-O in minute 3','Idiomatic enumerate + dict','Catches "abba" bug via trace']}},
  {at:'7 ·',t:'mindmap',cap:'Day 80 Mind Map: Coding Sprint 1',root:'Coding Sprint 1',branches:[
   {t:'Pattern Triggers',items:['Pair/Group → Hash Map','Subarray Sum → Prefix Sum','Contiguous → Sliding Window']},
   {t:'20-Min Clock',items:['2m Clarify edge cases','3m Agree on Big-O','10m Code + 5m Trace']},
   {t:'Pythonic Tools',items:['enumerate() & zip()','Counter & defaultdict','Early empty guards']},
   {t:'DSA Pattern',items:['Last-Seen Sliding Window','last[ch] >= l check','Never move l backward!']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 80 Conclusion: Master Arrays, Hashing & Sliding Windows',sub:'Pattern recognition + UMPC timing + careful dry-runs win live coding rounds',cards:[
   ['1. Align Before Typing','Confirm edge cases and Big-O complexity in the first 3–5 minutes.'],
   ['2. Know Your Cues','Map frequency/pair/subarray/window wording to O(n) Python structures fast.'],
   ['3. Trace Boundaries','Always test [], single-item, and backward-pointer traps like "abba".'],
   ['4. Next Step (Day 81)','Run Coding Sprint 2: Trees, Graphs, Heaps & Dynamic Programming.']
  ]}
 ],
 d81:[
  {main:1,t:'flow',cap:'Sprint 2 Pattern Selection Flow',n:[['Levels / Hops?','deque BFS + len(q)'],['Cycles / DAG?','3-Color DFS / Kahn’s'],['Top-K / Median?','heapq + tie-breaker'],['Choices / Ways?','Define dp[i] + base']],e:[['Levels / Hops?','Cycles / DAG?'],['Cycles / DAG?','Top-K / Median?'],['Top-K / Median?','Choices / Ways?']]},
  {at:'3 ·',t:'cmp',cap:'Slow Pitfalls vs Sprint 2 Pythonic Templates',L:{h:'Common Interview Traps',b:['list.pop(0) makes BFS O(n²)','(score, dict) crashes heapq','Deep recursion hits 1000 limit']},R:{h:'Sprint 2 Templates (BDHM)',b:['deque.popleft() is strict O(1)','(score, idx, dict) tie-breaks','Iterative BFS/DP scales cleanly']}},
  {at:'7 ·',t:'mindmap',cap:'Day 81 Mind Map: Coding Sprint 2',root:'Coding Sprint 2',branches:[
   {t:'Trees & Graphs',items:['deque + len(q) levels','3-color cycle DFS','Kahn’s topological sort']},
   {t:'Heaps',items:['heapq min-heap','(score, idx, item) tie','O(n log k) Top-K']},
   {t:'Dynamic Prog',items:['State dp[i] meaning','Recurrence + base case','Bottom-up O(1) space']},
   {t:'DSA Pattern',items:['Level-Order BFS','Array tree: 2i+1, 2i+2','O(n) depth grouping']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 81 Conclusion: Clean Templates for Trees, Graphs, Heaps & DP',sub:'Use deque for BFS, tie-break heapq tuples, and state DP recurrences aloud first',cards:[
   ['1. O(1) Queue Ops','Always use collections.deque.popleft() instead of list.pop(0) in BFS.'],
   ['2. Snapshot Depths','Loop for _ in range(len(q)) to group tree levels cleanly.'],
   ['3. State DP First','Define dp[i], recurrence, and base cases aloud before typing loops.'],
   ['4. Next Step (Day 82)','Recap Week 12 and build Project 11: Self-Correcting Browser + Vision Agent.']
  ]}
 ],
 d82:[
  {main:1,t:'flow',cap:'Project 11 Self-Correcting Browser Agent',n:[['Allowlist Check','urlparse().hostname'],['Observe A11y','Elements + SoM PNG'],['Typed Action','BrowserAction + HITL'],['Verify & Retry','DOM diff · loop detect']],e:[['Allowlist Check','Observe A11y'],['Observe A11y','Typed Action'],['Typed Action','Verify & Retry']]},
  {at:'Part B',t:'cmp',cap:'Brittle Selenium Script vs Self-Correcting Browser Agent',L:{h:'Brittle UI Script',b:['Hardcoded CSS selectors break','Infinite retries on popups','Checks URLs with naive "in"']},R:{h:'Project 11 Agent',b:['A11y tree + SoM grounding','Loop detection + re-planning','urlparse allowlist + HITL']}},
  {at:'Memory hooks',t:'mindmap',cap:'Day 82 Mind Map: Project 11 Browser Agent',root:'Project 11: Browser Agent',branches:[
   {t:'Guardrails',items:['urlparse().hostname allowlist','HITL before Pay/Submit','max_steps cap']},
   {t:'Observation',items:['Playwright A11y tree','Viewport screenshot','Verify post-click DOM']},
   {t:'Testing',items:['Local HTML fixtures','Modal-recovery test','Repeated-state loop guard']},
   {t:'DSA Pattern',items:['Word Ladder BFS','Mutate a..z per index','words.remove() visited']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 82 Conclusion: Project 11 Browser Agent Built',sub:'Grounded Playwright agent with urlparse allowlists, HITL, and local fixture recovery',cards:[
   ['1. Parse Hostnames','Always validate urlparse(url).hostname instead of naive substring checks.'],
   ['2. Break Loops Early','Hash recent (url, action) pairs so stuck buttons trigger re-planning.'],
   ['3. Test With Fixtures','Run deterministic pytest suites against local HTML pages in CI.'],
   ['4. Next Step (Day 83)','Add visual step traces, pass^3 metrics, ship v0.1 & Week 12 Prep.']
  ]}
 ],
 d83:[
  {main:1,t:'flow',cap:'Project 11 Day 2 Shipping Pipeline',n:[['Visual Traces','step_k.png + JSON'],['Measure pass^3','3/3 fixture consistency'],['60s Demo GIF','Popup recovery + HITL'],['CI + Tag v0.1','pytest + ruff + Mermaid']],e:[['Visual Traces','Measure pass^3'],['Measure pass^3','60s Demo GIF'],['60s Demo GIF','CI + Tag v0.1']]},
  {at:'3 ·',t:'cmp',cap:'Single Lucky Run vs pass^3 + Visual Traces',L:{h:'Unverified Demo',b:['1 happy-path run only','No step screenshots','Raw cookies in logs']},R:{h:'Project 11 (v0.1)',b:['pass^3 fixture consistency','Scrubbed PNG + JSON trace','60s recovery GIF + CI']}},
  {at:'7 ·',t:'mindmap',cap:'Day 83 Mind Map: Ship Project 11 & Week 12 Prep',root:'Ship Project 11 (v0.1)',branches:[
   {t:'Traces & Metrics',items:['step_k.png + step_k.json','Scrub secrets/cookies','pass^3 & avg steps']},
   {t:'Release',items:['60s modal-recovery GIF','Mermaid + pytest CI','Tag v0.1 cleanly']},
   {t:'Week 12 Prep',items:['5 Technical Q&As','1 HR reliability story','45s Project 11 pitch']},
   {t:'DSA Pattern',items:['Two-Heap Median','Max-heap lo + min-heap hi','O(log n) insert, O(1) read']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 83 Conclusion: Project 11 Shipped & Week 12 Complete',sub:'Visual dashcam traces + pass^3 consistency prove browser agent reliability',cards:[
   ['1. Dashcam Debugging','Per-step PNG + JSON traces expose visual popups and click blockers in seconds.'],
   ['2. Prove pass^3','Report 3/3 consecutive fixture passes alongside average step count.'],
   ['3. Week 12 Ready','Master DDP/FSDP/TP, pass^k evals, EU AI Act governance & Coding Sprints.'],
   ['4. Next Week (Week 13)','Deep-dive 100M-doc RAG, Multi-Tenant Platforms, Voice Design & Project 12.']
  ]}
 ],
 d84:[
  {main:1,t:'flow',cap:'100M-Doc Enterprise RAG Architecture',n:[['CDC Ingest','SHA-256 hash diff'],['Tenant Shards','Isolate org & GDPR drop'],['Quantized + ACL','Int8/binary + pre-filter'],['FP32 Rescore','Top 100 from NVMe SSD']],e:[['CDC Ingest','Tenant Shards'],['Tenant Shards','Quantized + ACL'],['Quantized + ACL','FP32 Rescore']]},
  {at:'3 ·',t:'cmp',cap:'10k Prototype RAG vs 100M Enterprise RAG',L:{h:'10k Prototype',b:['Uncompressed FP32 (~1 TB at 100M)','Post-filter ACLs (0 hits risk)','Full batch re-crawl on edits']},R:{h:'100M Enterprise RAG',b:['Int8/binary RAM + FP32 rescore','Pre-filter ACL bitmaps + shards','CDC content-hash incremental']}},
  {at:'7 ·',t:'mindmap',cap:'Day 84 Mind Map: 100M-Doc Enterprise RAG',root:'100M-Doc RAG',branches:[
   {t:'RAM & Storage',items:['100M×1536d FP32 ≈ 600GB+','Int8 (4×) / Binary (32×)','DiskANN / FP32 rescore']},
   {t:'Multi-Tenancy',items:['Shard by tenant_id','Pre-filter ACL bitmaps','Fast GDPR shard drop']},
   {t:'Freshness',items:['CDC event stream','sha256 chunk hash diff','Hybrid BM25 + dense']},
   {t:'DSA Pattern',items:['Rotated Binary Search','One half always sorted','O(log n) half-elimination']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 84 Conclusion: Scale RAG to 100M Chunks Without Breaking RAM',sub:'Quantized ANN + disk rescoring, pre-filter ACLs, and CDC hashing power enterprise scale',cards:[
   ['1. Compress & Rescore','Keep int8/binary vectors in RAM and rescore top 100 with exact FP32 on SSD.'],
   ['2. Pre-Filter ACLs','Apply tenant shards and permission bitmaps during ANN traversal, never after.'],
   ['3. Hash Before Embed','Use CDC + sha256 diffing so editing 1 page never re-embeds 100M chunks.'],
   ['4. Next Step (Day 85)','Design a Multi-Tenant SaaS Agent Platform with quotas, idempotency & billing.']
  ]}
 ],
 d85:[
  {main:1,t:'flow',cap:'Multi-Tenant Agent Platform & Billing',n:[['Auth + Idempotency','JWT + Idempotency-Key'],['Redis Quotas','Enforce RPM + TPM'],['Fair Queues','Per-tenant 202 async'],['Ledger + Webhook','Append-only + HMAC-SHA256']],e:[['Auth + Idempotency','Redis Quotas'],['Redis Quotas','Fair Queues'],['Fair Queues','Ledger + Webhook']]},
  {at:'3 ·',t:'cmp',cap:'Single-Tenant App vs Multi-Tenant SaaS Platform',L:{h:'Naive Shared App',b:['RPM-only limit (100k prompt)','Shared FIFO queue starves users','Double-billing on network retry']},R:{h:'Multi-Tenant Platform (IQFW)',b:['RPM + TPM Redis quotas','Fair per-tenant queues','Idempotency-Key + HMAC ledger']}},
  {at:'7 ·',t:'mindmap',cap:'Day 85 Mind Map: Multi-Tenant Agent Platform',root:'Multi-Tenant Platform',branches:[
   {t:'Isolation & Quotas',items:['RPM + TPM in Redis','Pre-authorize prompt tokens','tenant_id RLS everywhere']},
   {t:'Reliability',items:['Idempotency-Key dedup','Fair per-tenant queues','202 async + retries']},
   {t:'Billing & Callbacks',items:['Append-only usage ledger','HMAC-SHA256 webhooks','hmac.compare_digest()']},
   {t:'DSA Pattern',items:['Two-Stack Queue','Lazy transfer in_st → out_st','Amortized O(1) per op']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 85 Conclusion: Isolate Tenants, Meter Usage, and Deduplicate Retries',sub:'Dual RPM/TPM quotas, Idempotency-Keys, fair queues, and append-only ledgers',cards:[
   ['1. Meter Both Axes','Enforce both RPM and TPM in Redis so huge prompts can’t starve neighbors.'],
   ['2. Make Retries Safe','Require Idempotency-Key on billable POSTs and verify webhooks with compare_digest.'],
   ['3. Log Append-Only','Record immutable usage events instead of contending on row-level balance updates.'],
   ['4. Next Step (Day 86)','Design a Low-Latency Voice & Multimodal Copilot at global edge scale.']
  ]}
 ],
 d86:[
  {main:1,t:'flow',cap:'Global Sub-400ms Voice & Screen Copilot',n:[['WebRTC Edge SFU','Opus UDP + AEC + 1fps'],['Semantic VAD','Turn detect + barge-in'],['Multimodal Live','~220ms TTFA native audio'],['Async Tools','Spoken ack + TTFA logs']],e:[['WebRTC Edge SFU','Semantic VAD'],['Semantic VAD','Multimodal Live'],['Multimodal Live','Async Tools']]},
  {at:'3 ·',t:'cmp',cap:'Centralized 30-fps Voice vs Edge SFU + 1-fps Diff',L:{h:'Naive Voice Setup',b:['1 central server (+180ms RTT)','30 fps static screen burn','300ms silence cuts off "um..."']},R:{h:'Global Edge Copilot (ESKA)',b:['Regional WebRTC Edge SFU','1-fps / keyframe-diff vision','Semantic VAD + async tool ack']}},
  {at:'7 ·',t:'mindmap',cap:'Day 86 Mind Map: Voice & Multimodal Copilot Design',root:'Voice Copilot Design',branches:[
   {t:'Edge Media',items:['Regional WebRTC SFU','Adaptive jitter buffer','Opus + AEC']},
   {t:'Turn & Tools',items:['Semantic VAD endpointing','Barge-in buffer flush','Async tool + spoken ack']},
   {t:'Vision & Metrics',items:['1-fps / keyframe diff','Track p95 TTFA','Text transcripts for evals']},
   {t:'DSA Pattern',items:['Trapping Rain Water','Two Pointers O(1) space','Move shorter wall inward']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 86 Conclusion: Engineer Every Millisecond of TTFA',sub:'Regional WebRTC SFUs, semantic turn detection, and keyframe diffs power sub-400ms voice UX',cards:[
   ['1. Terminate Close','Use regional WebRTC Edge SFUs to minimize public-internet jitter.'],
   ['2. Never Block Audio','Run tool calls asynchronously with spoken acks and flush on barge-in.'],
   ['3. Diff Screen Frames','Send screen frames only at 1 fps or when pixels actually change.'],
   ['4. Next Step (Day 87)','Debug production AI incidents with shadow traffic, 5% canaries & postmortems.']
  ]}
 ],
 d87:[
  {main:1,t:'flow',cap:'Canary Rollout, Rollback & Postmortem Loop',n:[['Shadow Traffic','Silent candidate compare'],['5% Canary','Auto-rollback on JSON/p95'],['Flag Revert <60s','Stop user impact first'],['5-Whys + CI','Bisect & add golden test']],e:[['Shadow Traffic','5% Canary'],['5% Canary','Flag Revert <60s'],['Flag Revert <60s','5-Whys + CI']]},
  {at:'3 ·',t:'cmp',cap:'HTTP-500-Only Monitoring vs AI Incident Ops',L:{h:'Classic 500-Only Ops',b:['Misses silent 200-OK hallucinations','15-min Docker rebuild to revert','Postmortem says "be careful"']},R:{h:'AI Incident Ops (SCRB)',b:['Monitors JSON validity & refusals','<60s feature-flag rollback first','Blameless 5-Whys + CI test']}},
  {at:'7 ·',t:'mindmap',cap:'Day 87 Mind Map: AI Incident Ops & Canaries',root:'Production AI Ops',branches:[
   {t:'Safe Rollout',items:['Shadow traffic mirror','5% canary auto-rollback','Pin model snapshots']},
   {t:'Fast Recovery',items:['Rollback first (<60s)','Feature-flagged prompts','Bisect 4 moving parts']},
   {t:'Postmortem',items:['Blameless 5-Whys','Monitor 200-OK schema/refusal','Add incident to golden CI']},
   {t:'DSA Pattern',items:['First Bad Version','Lower-bound binary search','if is_bad(mid): hi = mid']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 87 Conclusion: Roll Back Fast, Learn Permanently',sub:'Shadow tests, 5% canary gates, and blameless postmortems turn outages into CI tests',cards:[
   ['1. Watch Silent 200s','Alert on JSON validity, refusal spikes, and online judge drops—not just 500s.'],
   ['2. Revert in <60s','Always roll back via feature flag first, then bisect offline in staging.'],
   ['3. Lock Into CI','Every blameless postmortem must add a permanent regression test to CI.'],
   ['4. Next Step (Day 88)','Optimize your Resume, LinkedIn, and Cold Outreach hiring funnel.']
  ]}
 ],
 d88:[
  {main:1,t:'flow',cap:'AI Engineer Hiring Funnel & Outreach',n:[['1-Page XYZ PDF','Single-column ATS-safe'],['LinkedIn + GitHub','Pin top 4 + 60s demos'],['Warm + 4-Line Note','Stack fit + demo link'],['Weekly Funnel','Track screen & onsite %']],e:[['1-Page XYZ PDF','LinkedIn + GitHub'],['LinkedIn + GitHub','Warm + 4-Line Note'],['Warm + 4-Line Note','Weekly Funnel']]},
  {at:'3 ·',t:'cmp',cap:'Generic Buzzword Resume vs Quantified XYZ Funnel',L:{h:'Generic Application',b:['2-column graphic skill bars','"Built an AI chatbot" bullets','100 cold Easy-Apply clicks']},R:{h:'High-Signal Funnel (XAFW)',b:['1-col ATS text-parseable PDF','XYZ: recall, p95, $/1k, ASR%','Warm referrals + 4-line demo note']}},
  {at:'7 ·',t:'mindmap',cap:'Day 88 Mind Map: Resume & Hiring Funnel',root:'AI Hiring Funnel',branches:[
   {t:'Resume Craft',items:['Google XYZ impact bullets','1-page single-column PDF','ATS keywords + live links']},
   {t:'Outreach',items:['Warm referrals first','4-line HM note + 60s GIF','Tailor top 3 bullets']},
   {t:'Funnel Ops',items:['Track app → screen %','Track screen → coding %','Weekly LinkedIn demo posts']},
   {t:'DSA Pattern',items:['Two Sum II Sorted','Converging l & r pointers','O(n) time, O(1) space']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 88 Conclusion: Package Quantified Impact & Measure Your Funnel',sub:'XYZ bullets, 60-second demos, and targeted 4-line outreach 3× interview callbacks',cards:[
   ['1. Lead With XYZ','Quantify recall lift, p95 latency, unit cost, and safety in every bullet.'],
   ['2. Keep PDFs Parseable','Use a clean 1-page single-column PDF with clickable repo and demo links.'],
   ['3. Debug Your Funnel','Track conversion at every stage so you fix the exact bottleneck fast.'],
   ['4. Next Step (Day 89)','Recap Week 13 and build Project 12: Multimodal Voice + Vision Copilot.']
  ]}
 ],
 d89:[
  {main:1,t:'flow',cap:'Project 12 Multimodal Voice & Vision Copilot',n:[['Audio + Keyframes','16kHz PCM + 1fps diff'],['Gemini Live','client.aio.live.connect()'],['Async Tools','Spoken acks, non-blocking'],['Barge-In + TTFA','Flush PlaybackBuffer + log']],e:[['Audio + Keyframes','Gemini Live'],['Gemini Live','Async Tools'],['Async Tools','Barge-In + TTFA']]},
  {at:'Part B',t:'cmp',cap:'Untestable Hardware Script vs Modular Live Copilot',L:{h:'Monolithic Script',b:['API key in browser JS','No barge-in queue flush','30 identical frames/sec']},R:{h:'Project 12 Copilot',b:['Backend token/WS bridge','Pure-Python PlaybackBuffer tests','1-fps diff + TTFA logger']}},
  {at:'Memory hooks',t:'mindmap',cap:'Day 89 Mind Map: Project 12 Multimodal Copilot',root:'Project 12: Live Copilot',branches:[
   {t:'Core Modules',items:['PlaybackBuffer flush','should_send_frame() diff','google-genai Live bridge']},
   {t:'Responsiveness',items:['Async tool execution','Spoken filler acks','p50/p95 TTFA timer']},
   {t:'Security & CI',items:['Backend ephemeral tokens','Offline pytest unit tests','Zero live mic needed']},
   {t:'DSA Pattern',items:['Container Most Water','Move shorter wall inward','O(n) greedy two pointers']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 89 Conclusion: Project 12 Live Copilot Built',sub:'Modular barge-in buffering, keyframe throttling, and TTFA telemetry over Gemini Live',cards:[
   ['1. Test Pure Logic','Isolate PlaybackBuffer and keyframe diffing so pytest runs without mic hardware.'],
   ['2. Keep Keys Server-Side','Proxy via FastAPI WebSockets or mint short-lived ephemeral session tokens.'],
   ['3. Measure TTFA','Track Time-to-First-Audio from speech-end to first speaker chunk.'],
   ['4. Next Step (Day 90)','Record a 60s barge-in demo, publish TTFA metrics, ship v0.1 & Week 13 Prep.']
  ]}
 ],
 d90:[
  {main:1,t:'flow',cap:'Project 12 Day 2 Shipping Pipeline',n:[['TTFA + Savings','p50/p95 + % frames skipped'],['60s Live Demo','Barge-in + screen reasoning'],['Mermaid README','Trade-offs + mock quickstart'],['CI + Tag v0.1','Docker + pytest + LinkedIn']],e:[['TTFA + Savings','60s Live Demo'],['60s Live Demo','Mermaid README'],['Mermaid README','CI + Tag v0.1']]},
  {at:'3 ·',t:'cmp',cap:'Average-Only Script vs Verified Project 12 Release',L:{h:'Unmeasured Demo',b:['Reports only mean latency','5-minute unedited video','Requires live mic for tests']},R:{h:'Project 12 (v0.1)',b:['p50/p95 TTFA + % skipped','Punchy 60s barge-in demo','Offline mock CLI + Docker CI']}},
  {at:'7 ·',t:'mindmap',cap:'Day 90 Mind Map: Ship Project 12 & Week 13 Prep',root:'Ship Project 12 (v0.1)',branches:[
   {t:'Metrics & Demo',items:['p50/p95 TTFA percentile','% vision frames skipped','60s barge-in + screen GIF']},
   {t:'Release',items:['Offline mock CLI mode','Docker + pytest/ruff CI','Tag v0.1 + LinkedIn post']},
   {t:'Week 13 Prep',items:['5 Technical Q&As','1 HR incident story','45s Project 12 pitch']},
   {t:'DSA Pattern',items:['Permutations Backtrack','used boolean array','Append path[:] copy']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 90 Conclusion: Project 12 Shipped & Week 13 Complete',sub:'Multimodal Voice + Vision Copilot verified with TTFA telemetry and 60s barge-in demo',cards:[
   ['1. Prove Tail & Cost','Publish both p95 TTFA and % vision frames skipped in your README.'],
   ['2. Show Barge-In Live','A 60-second interruption + screen-reasoning demo stands out immediately.'],
   ['3. Week 13 Ready','Master 100M RAG, Multi-Tenant Billing, Voice Design, Incident Ops & Funnels.'],
   ['4. Final Week (Week 14)','STAR Behavioral, Live Coding Mocks, Take-Home Playbook & Day 100 Graduation!']
  ]}
 ],
 d91:[
  {main:1,t:'flow',cap:'2-Minute AI Engineer STAR-L Story Arc',n:[['S + T (20s)','Crisp context & SLA'],['Action (55s)','Say "I" + rejected trade-offs'],['Result (25s)','Recall, p95, $/1k, ASR%'],['Lesson (15s)','Systemic CI/eval added']],e:[['S + T (20s)','Action (55s)'],['Action (55s)','Result (25s)'],['Result (25s)','Lesson (15s)']]},
  {at:'3 ·',t:'cmp',cap:'Rambling "We" Story vs Crisp AIMR STAR Story',L:{h:'Weak Behavioral Answer',b:['4-minute background ramble','Says "we" with unclear role','Ends mistake story with "be careful"']},R:{h:'AIMR STAR Story (Day 91)',b:['90–120s with 50%+ on "I" Action','Explains trade-offs rejected','Closes with systemic CI/eval fix']}},
  {at:'7 ·',t:'mindmap',cap:'Day 91 Mind Map: Behavioral STAR Mastery',root:'STAR Behavioral',branches:[
   {t:'5 Core Themes',items:['Ambiguity (evals first)','Production incident','Trade-off / conflict']},
   {t:'Delivery (AIMR)',items:['Action-heavy (say "I")','Impact metrics','Max 2 minutes']},
   {t:'Closing',items:['Systemic CI/eval lesson','3 smart questions to ask','Invite follow-up probes']},
   {t:'DSA Pattern',items:['Filtered Two Pointers','isalnum() + lower()','O(n) time, O(1) space']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 91 Conclusion: Five Metric-Backed Stories Cover Everything',sub:'Keep STAR answers under 2 minutes, focus on "I", and close with systemic lessons',cards:[
   ['1. Build 5 Anchors','Map Ambiguity, Incident, Trade-off, Scale/Cost, and Ownership to your projects.'],
   ['2. Own Decisions','Explain what YOU decided and which alternative you rejected—with numbers.'],
   ['3. Close With CI','End failure stories with the automated test or canary gate you added permanently.'],
   ['4. Next Step (Day 92)','Practice Live Coding Mock 1: Streaming SSE/NDJSON parsers & frame stacks.']
  ]}
 ],
 d92:[
  {main:1,t:'flow',cap:'Streaming Chunk Parser & Frame Stack Pattern',n:[['Clarify Bounds','Split lines · multi-digit'],['Carryover Buffer','split("\\n") · keep tail'],['Frame Stack','Push (prev, k) on "["'],['EOF Flush','Emit final non-empty buf']],e:[['Clarify Bounds','Carryover Buffer'],['Carryover Buffer','Frame Stack'],['Frame Stack','EOF Flush']]},
  {at:'3 ·',t:'cmp',cap:'Fragile Line Splitting vs Carryover Buffer + Stack',L:{h:'Fragile Parser',b:['Assumes 1 chunk == 1 line','Assumes 1-digit counts (0–9)','Drops un-newlined EOF tail']},R:{h:'Production Parser (BNSF)',b:['Carryover tail across chunks','k = k * 10 + int(ch)','list + "".join() + EOF flush']}},
  {at:'7 ·',t:'mindmap',cap:'Day 92 Mind Map: Coding Mock 1 (Streaming Parsers)',root:'Streaming Parsers',branches:[
   {t:'Chunk Buffering',items:['buf += chunk','lines = buf.split("\\n")','buf = lines.pop() + EOF']},
   {t:'Nested State',items:['Frame stack (cur, k)','Multi-digit k*10 + d','Iterative (no recursion limit)']},
   {t:'Python Hygiene',items:['list.append() + "".join()','O(n) linear string build','Test split-chunk edge cases']},
   {t:'DSA Pattern',items:['Decode String Stack','Push (cur, k) on "["','Pop & multiply on "]"']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 92 Conclusion: Handle Split Chunks & Nested Frames Cleanly',sub:'Carryover buffers, multi-digit parsing, and frame stacks ace practical AI coding rounds',cards:[
   ['1. Never Trust Packet Size','Buffer partial lines across reads and always flush the trailing buffer at EOF.'],
   ['2. Stack Nested Context','Push (outer_state, count) on open delimiters instead of writing brittle recursion.'],
   ['3. Join Linearly','Accumulate strings in a list and "".join() at the end to avoid O(n²) copies.'],
   ['4. Next Step (Day 93)','Practice Live Coding Mock 2: Token Buckets, Bounded Async & TimeMaps.']
  ]}
 ],
 d93:[
  {main:1,t:'flow',cap:'Token Bucket & Bounded Async Concurrency',n:[['Monotonic dt','time.monotonic() - last'],['Refill Bucket','min(cap, tokens + rate*dt)'],['Semaphore(k)','Bound asyncio.gather()'],['Clean Release','async with sem handles err']],e:[['Monotonic dt','Refill Bucket'],['Refill Bucket','Semaphore(k)'],['Semaphore(k)','Clean Release']]},
  {at:'3 ·',t:'cmp',cap:'Unbounded Async + Wall Clock vs Production Infra',L:{h:'Fragile Infra Code',b:['time.time() jumps on NTP','Sliding log O(N) RAM at 100k RPM','Unbounded asyncio.gather(5000)']},R:{h:'Infra Mock Pattern (MSBT)',b:['time.monotonic() never reverses','Token Bucket O(1) RAM/tenant','asyncio.Semaphore(k) + bisect_right']}},
  {at:'7 ·',t:'mindmap',cap:'Day 93 Mind Map: Coding Mock 2 (Rate Limiters & Async)',root:'Infra Coding Mock 2',branches:[
   {t:'Rate Limiters',items:['Token Bucket O(1) RAM','Sliding Window deque','time.monotonic() deltas']},
   {t:'Async Concurrency',items:['asyncio.Semaphore(k)','async with sem cleanup','Jittered 429 backoff']},
   {t:'Time-Versioned KV',items:['Parallel times & vals','bisect_right(times, ts)','Handle i == 0 cleanly']},
   {t:'DSA Pattern',items:['TimeMap Binary Search','O(1) set, O(log n) get','vals[k][i - 1] latest']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 93 Conclusion: Build O(1) Limiters & Bounded Async Pools',sub:'Monotonic clocks, Token Buckets, Semaphores, and bisect_right ace AI infra mocks',cards:[
   ['1. Use Monotonic Clocks','Avoid NTP backward-jump bugs by always measuring elapsed time with time.monotonic().'],
   ['2. Bound Every Gather','Wrap concurrent API calls in asyncio.Semaphore(k) to prevent 429s and socket exhaustion.'],
   ['3. Version With bisect_right','Query latest config/prompt versions <= timestamp in O(log n) cleanly.'],
   ['4. Next Step (Day 94)','Master the 4-to-6 Hour AI Take-Home Assignment Playbook.']
  ]}
 ],
 d94:[
  {main:1,t:'flow',cap:'4-to-6 Hour AI Take-Home Playbook',n:[['Protocol + Mock','Swap live LLM & MockLLM'],['Core Pipeline','Typed Pydantic + modules'],['Tests + Eval','pytest + 10-case benchmark'],['Fresh Venv + README','2-cmd run + "Next Steps"']],e:[['Protocol + Mock','Core Pipeline'],['Core Pipeline','Tests + Eval'],['Tests + Eval','Fresh Venv + README']]},
  {at:'3 ·',t:'cmp',cap:'25-Hour Over-Engineered UI vs Focused METF Submission',L:{h:'Common Take-Home Trap',b:['Requires paid API key to run','0 unit tests or eval numbers','20 hours on custom React CSS']},R:{h:'Winning METF Submission',b:['Offline MockLLM + pytest green','10-case eval accuracy/latency','Tested in fresh venv + Next Steps']}},
  {at:'7 ·',t:'mindmap',cap:'Day 94 Mind Map: Take-Home Playbook',root:'Take-Home Playbook',branches:[
   {t:'Zero Friction',items:['typing.Protocol MockLLM','No API key needed for pytest','Fresh venv + .env.example']},
   {t:'High-Signal Proof',items:['10-case eval script','Pydantic typed schemas','70% core + tests timebox']},
   {t:'README & Debrief',items:['2-command quickstart','Mermaid architecture','Trade-offs & "Next Steps"']},
   {t:'DSA Pattern',items:['Spiral Matrix 4-Bounds','top<=bottom, left<=right','Check guards before bottom/left']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 94 Conclusion: Ship Zero-Friction, Eval-Backed Take-Homes',sub:'Offline mock mode, pytest, a 10-case eval table, and fresh-venv testing win reviews',cards:[
   ['1. Remove Friction','Use typing.Protocol + MockLLM so reviewers run pytest in 10 seconds with no keys.'],
   ['2. Prove Quality','Include a 10-case eval script even when the prompt didn’t ask for one.'],
   ['3. Guide the Debrief','Add a crisp "Trade-offs & Next Steps" section and test in a fresh venv.'],
   ['4. Next Step (Day 95)','Synthesize Modules 1–13 in the Full-Stack AI Architecture Review.']
  ]}
 ],
 d95:[
  {main:1,t:'flow',cap:'Unified 5-Layer Production AI Stack (GCRSF)',n:[['1. Edge Gateway','DLP scrub · quotas · 429'],['2. Cache & Router','Prefix cache · mini/frontier'],['3. RAG & Agents','Pre-ACL GraphRAG · MCP/A2A'],['4. Serving + Evals','Breaker/vLLM + CI/Flywheel']],e:[['1. Edge Gateway','2. Cache & Router'],['2. Cache & Router','3. RAG & Agents'],['3. RAG & Agents','4. Serving + Evals']]},
  {at:'3 ·',t:'cmp',cap:'Disconnected LLM Wrapper vs Unified 5-Layer Stack',L:{h:'Fragile Wrapper',b:['No DLP, quotas, or pre-ACLs','Hardcoded 1 model with no fallback','Zero evals or feedback flywheel']},R:{h:'Unified 5-Layer Stack (GCRSF)',b:['Gateway DLP + RPM/TPM + 429','Prefix cache + pre-ACL + HITL','Multi-region breaker + CI flywheel']}},
  {at:'7 ·',t:'mindmap',cap:'Day 95 Mind Map: Full-Stack AI Architecture Review',root:'5-Layer AI Stack',branches:[
   {t:'Ingress & Routing',items:['DLP PII scrub + 429','RPM + TPM quotas','Prefix cache + mini router']},
   {t:'Retrieval & Agents',items:['Hybrid/GraphRAG + pre-ACL','MCP tools + A2A hops','Sandboxes + HITL gates']},
   {t:'Serving & Flywheel',items:['vLLM / QLoRA / GRPO','Circuit breaker + DR','CI pass^k + red-team + 5% judge']},
   {t:'DSA Pattern',items:['Rotate Image 90° CW','Transpose (j > i)','row.reverse() O(1) space']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 95 Conclusion: One Unified Mental Model Across 95 Days',sub:'Connect Gateway, Cache/Router, RAG/Agents, Serving, and Evals into a closed loop',cards:[
   ['1. Think in 5 Layers','Trace every request from Edge DLP through Retrieval/Serving to the Flywheel.'],
   ['2. Cheapest Lever First','Exhaust prompting, caching, RAG, and routing before custom fine-tuning.'],
   ['3. Keep Modules Swappable','Clean interfaces let you upgrade models or self-host vLLM without rewrites.'],
   ['4. Next Step (Day 96)','Final Capstone Polish: Live Demo, Portfolio Audit & Week 14 Recap!']
  ]}
 ],
 d96:[
  {main:1,t:'flow',cap:'Final Portfolio Audit & Live Demo Launch',n:[['Pin Top 4','Production, GraphRAG, GRPO, Live'],['Fresh Clone','/tmp pytest + ruff + secret scan'],['Deploy Space','Rate-limited HF/Cloud Run'],['Align Resume','XYZ metrics == README tables']],e:[['Pin Top 4','Fresh Clone'],['Fresh Clone','Deploy Space'],['Deploy Space','Align Resume']]},
  {at:'Part B',t:'cmp',cap:'Unverified Repo Collection vs Audited Top-4 Portfolio',L:{h:'Unverified Profile',b:['30 half-finished tutorial forks','Unthrottled API key in live demo','Resume numbers mismatch README']},R:{h:'Audited Top 4 (PCDA)',b:['4 pinned diverse flagships','/tmp fresh-clone pytest green','Aligned XYZ + rate-limited Space']}},
  {at:'Memory hooks',t:'mindmap',cap:'Day 96 Mind Map: Final Portfolio Audit',root:'Portfolio Audit',branches:[
   {t:'Curation & Safety',items:['Pin top 4 flagships','Secret scan Git history','Clean .env.example']},
   {t:'Verification',items:['Fresh /tmp clone','Offline pytest + ruff','Rate-limited HF Space']},
   {t:'Alignment',items:['Resume XYZ == README','LinkedIn Featured demos','60s GIFs above fold']},
   {t:'DSA Pattern',items:['Tree Codec Preorder','Emit "#" for None','iter(split(",")) rebuild']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 96 Conclusion: Portfolio Audited & Live Demo Ready',sub:'Fresh-clone verified, secret-scanned, rate-limited, and aligned with your resume',cards:[
   ['1. Fresh-Clone Proof','Verify every pinned repo from /tmp so reviewers hit zero missing setup steps.'],
   ['2. Rate-Limit Demos','Protect public Spaces with quotas or deterministic mock fallbacks.'],
   ['3. Sync All Metrics','Ensure every resume bullet matches your README benchmark tables exactly.'],
   ['4. Next Step (Day 97)','Run your timed Final Dress Rehearsal + Week 14 Interview Prep.']
  ]}
 ],
 d97:[
  {main:1,t:'flow',cap:'Full AI Engineer Onsite Dress Rehearsal',n:[['Coding (20m)','UMPC · Word Search trace'],['System Design (45m)','CMADF · 5 layers + math'],['ML / AI Dive','RAG/GraphRAG · LoRA/GRPO'],['STAR + Reverse Qs','AIMR <2m + 3 team Qs']],e:[['Coding (20m)','System Design (45m)'],['System Design (45m)','ML / AI Dive'],['ML / AI Dive','STAR + Reverse Qs']]},
  {at:'3 ·',t:'cmp',cap:'Passive Textbook Prep vs Timed Metric-Anchored Rehearsal',L:{h:'Passive Reading',b:['Reads notes silently untimed','Gives generic textbook answers','Says "No questions" at end']},R:{h:'Timed Rehearsal (TCRQ)',b:['20m coding + 45m design clocks','Quotes Project 1–12 metrics','Asks 3 Staff-level eval Qs']}},
  {at:'7 ·',t:'mindmap',cap:'Day 97 Mind Map: Final Interview Dress Rehearsal',root:'Final Loop Rehearsal',branches:[
   {t:'Timed Rounds',items:['20m Coding (UMPC)','45m Design (CMADF)','15m Behavioral (AIMR)']},
   {t:'Anchored Proof',items:['Quote recall & p95','Quote $/1k & ASR%','Cite real projects']},
   {t:'Reverse Interview',items:['How do you gate evals?','Top bottleneck now?','Feedback flywheel?']},
   {t:'DSA Pattern',items:['Word Search Grid DFS','Mark "#" in-place','Restore on backtrack']}
  ]},
  {at:'Spaced revision',t:'summary',cap:'Day 97 Conclusion: Timed Dress Rehearsal Complete',sub:'Pacing, project-anchored answers, and sharp reverse-interview questions locked in',cards:[
   ['1. Respect the Clock','Timed practice prevents rushing coding traces or skipping design flywheels.'],
   ['2. Anchor in Code','Tie every ML and system concept back to metrics from projects you built.'],
   ['3. Interview Them Back','Ask about eval gates, tail latency, and feedback flywheels at the end.'],
   ['4. Next Step (Day 98)','Master Salary Negotiation, Offer Math & your First 90 Days plan.']
  ]}
 ],
 d98:[
  {main:1,t:'flow',cap:'Offer Negotiation & First 90 Days Plan',n:[['Defer Early','Ask band · focus on fit'],['Model Total Comp','Base + bonus + equity haircut'],['Calm Counter','Ask base, sign-on, equity'],['Days 1–90 Plan','Week 1 PR → own bottleneck']],e:[['Defer Early','Model Total Comp'],['Model Total Comp','Calm Counter'],['Calm Counter','Days 1–90 Plan']]},
  {at:'3 ·',t:'cmp',cap:'Reactive Acceptance vs Calm Total-Comp Negotiation',L:{h:'Common Offer Mistake',b:['Names low number on call #1','Equates paper options to cash','Waits 4 weeks for first PR']},R:{h:'Disciplined Approach (BTCS)',b:['Asks band first; waits for offer','Discounts illiquid options','Ships PR Week 1 + 30-60-90']}},
  {at:'7 ·',t:'mindmap',cap:'Day 98 Mind Map: Negotiation & First 90 Days',root:'Offers & First 90 Days',branches:[
   {t:'Negotiation',items:['Defer number early','Compare annual Total Comp','Sign-on & equity flexibility']},
   {t:'Days 1–30',items:['Ship small PR Week 1','Map evals & constraints','Shadow on-call / incidents']},
   {t:'Days 31–90',items:['Own p95 / cost bottleneck','Lead end-to-end launch','Document & share learnings']},
   {t:'DSA Pattern',items:['Buy & Sell Stock','Track min_p single pass','O(n) time, O(1) space']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 98 Conclusion: Negotiate Calmly & Start Strong',sub:'Defer comp numbers early, model liquid Total Comp, and execute a 30-60-90 plan',cards:[
   ['1. Wait for Leverage','Defer sharing salary targets until you have a written/verbal offer.'],
   ['2. Compare Apples-to-Apples','Apply realistic liquidity haircuts to private startup options vs. RSUs.'],
   ['3. Ship Week 1','Land a small PR immediately and audit evals before proposing big rewrites.'],
   ['4. Next Step (Day 99)','Build a sustainable 2-hour Weekly AI Engineering Radar.']
  ]}
 ],
 d99:[
  {main:1,t:'flow',cap:'Sustainable 2-Hour Weekly AI Radar',n:[['Mute Daily FOMO','Batch news once/week'],['Changelogs (30m)','vLLM, LangGraph, TRL, SDKs'],['Pass-1 Papers (30m)','Abstract, figs, ablations'],['Eval Sandbox (60m)','Test on your 50-item holdout']],e:[['Mute Daily FOMO','Changelogs (30m)'],['Changelogs (30m)','Pass-1 Papers (30m)'],['Pass-1 Papers (30m)','Eval Sandbox (60m)']]},
  {at:'3 ·',t:'cmp',cap:'Daily Hype Doomscrolling vs 2-Hour Weekly Radar',L:{h:'Daily Hype FOMO',b:['2 hrs/day refreshing feeds','Chases every wrapper library','Trusts marketing charts']},R:{h:'Weekly Radar (CPET)',b:['2 hrs/week focused curation','Primary changelogs + Pass 1','Tests on own golden evals']}},
  {at:'7 ·',t:'mindmap',cap:'Day 99 Mind Map: Staying Current Without Burnout',root:'Weekly AI Radar',branches:[
   {t:'Signal Sources',items:['SDK & vLLM changelogs','HF Daily Papers (Pass 1)','Production postmortems']},
   {t:'Verification',items:['Run on own 50-item eval','Measure accuracy, p95, $/1k','Ignore unverified hype']},
   {t:'Compounding',items:['3m/day Daily Review','1 monthly deep note','Timeless fundamentals']},
   {t:'DSA Pattern',items:['Climbing Stairs DP','a, b = b, a + b','O(n) time, O(1) space']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 99 Conclusion: Stay Ahead in 2 Focused Hours a Week',sub:'Primary changelogs, Pass-1 papers, and your own golden evals beat daily hype',cards:[
   ['1. Batch Your News','Protect deep engineering focus by batching AI reading into 2 hours/week.'],
   ['2. Trust Your Evals','Benchmark every hyped release against your own domain’s golden eval suite.'],
   ['3. Keep Fundamentals','Spaced repetition + systems/eval rigor make new frameworks easy to learn.'],
   ['4. Final Step (Day 100)','Graduation Day! Synthesize all 100 days & launch your next milestone.']
  ]}
 ],
 d100:[
  {main:1,t:'flow',cap:'100 Days of AI Engineering Mastery Arc',n:[['Months 1–2','LLMs, RAG, Agents, MCP'],['Month 3','QLoRA, DPO, vLLM, GraphRAG, A2A'],['Month 4','100M RAG, Voice, Coding, Offers'],['Day 100+','Review + Radar + Ship']],e:[['Months 1–2','Month 3'],['Month 3','Month 4'],['Month 4','Day 100+']]},
  {at:'3 ·',t:'cmp',cap:'Passive Tutorial Watcher vs 100-Day AI Engineer',L:{h:'Before Day 1',b:['Tutorial notebooks only','No evals or latency math','Prompt-only safety rules']},R:{h:'Day 100 Graduate (BMHT)',b:['12 evaluated flagship systems','100 Pythonic DSA problems','Full-stack 5-layer mastery']}},
  {at:'7 ·',t:'mindmap',cap:'Day 100 Mind Map: Graduation & Continuous Growth',root:'100 Days Complete!',branches:[
   {t:'Core & Retrieval',items:['Structured Pydantic','Hybrid & GraphRAG','Vision-Language RAG']},
   {t:'Agents & Tuning',items:['LangGraph, MCP & A2A','QLoRA, DPO & GRPO','vLLM & Gemini Live']},
   {t:'Scale & Interviews',items:['100M RAG & Multi-Tenant','DLP, Canaries & Governance','100 DSA + STAR + CMADF']},
   {t:'DSA Pattern',items:['Merge K Sorted Lists','K-way Min-Heap (val,li,ei)','O(N log k) optimal merge']}
  ]},
  {at:'11 ·',t:'summary',cap:'Day 100 Conclusion: Build, Measure, Harden, and Ship!',sub:'You completed 100 Days of AI Engineering—keep Daily Review and Weekly Radar rolling',cards:[
   ['1. 12 Systems Shipped','From Structured Extraction and RAG to GraphRAG, A2A, GRPO, and Live Voice.'],
   ['2. 100 DSA Mastered','Arrays, Trees, Graphs, Heaps, Tries, and DP—all in clean idiomatic Python.'],
   ['3. Keep Retaining','Spend 3 min/day in Daily Review + Month 1–4 Recaps to lock it in forever.'],
   ['4. Launch Publicly','Share your Day 100 retrospective, top 4 pinned repos, and go build!']
  ]}
 ]
};

const place=sp=>{
 const node=E(V[sp.t](sp));
 if(sp.main){const sv=$('main>svg[data-steps]');if(sv)sv.replaceWith(node);return}
 const hs=$$('main h2,main h3'),i=hs.findIndex(h=>h.textContent.trim().startsWith(sp.at));if(i<0)return;
 if(sp.top)hs[i].after(node);else{const nx=hs[i+1];if(nx)nx.before(node);else{const nv=$$('main .nav');const l=nv[nv.length-1];l?l.before(node):$('main').append(node)}}};
(SP[P]||[]).forEach(sp=>{try{place(sp)}catch(e){}});

$$('.mm').forEach(figEl=>{
 const vp=$('.mm-vp',figEl),g=$('.mm-g',figEl),svg=$('svg',vp);
 if(!vp||!g||!svg)return;
 let sc=1,tx=0,ty=0,drag=false,moved=false,sx=0,sy=0,stx=0,sty=0,focus=null;
 const apply=()=>{g.setAttribute('transform',`translate(${tx.toFixed(1)},${ty.toFixed(1)}) scale(${sc.toFixed(3)})`)};
 const zoom=(f,cx=320,cy=200)=>{const nsc=Math.max(.6,Math.min(2.8,sc*f)),r=nsc/sc;tx=cx-(cx-tx)*r;ty=cy-(cy-ty)*r;sc=nsc;apply();if(window.ML)ML.award('mm-'+P,3,'Mind map explored')};
 $('.mm-bar',figEl).onclick=e=>{const z=e.target.dataset.z;if(z==='1')zoom(1.25);if(z==='-1')zoom(.8);if(z==='0'){sc=1;tx=0;ty=0;focus=null;$$('.mm-b',g).forEach(b=>b.classList.remove('dim','rev'));vp.classList.remove('mm-recall');apply()}if(e.target.dataset.rec){const on=vp.classList.toggle('mm-recall');e.target.classList.toggle('on',on);if(!on)$$('.mm-b',g).forEach(b=>b.classList.remove('rev'))}};
 vp.addEventListener('wheel',e=>{e.preventDefault();const r=svg.getBoundingClientRect(),cx=(e.clientX-r.left)/r.width*640,cy=(e.clientY-r.top)/r.height*400;zoom(e.deltaY<0?1.12:.89,cx,cy)},{passive:false});
 vp.addEventListener('pointerdown',e=>{drag=true;moved=false;sx=e.clientX;sy=e.clientY;stx=tx;sty=ty;vp.classList.add('drag');vp.setPointerCapture(e.pointerId)});
 vp.addEventListener('pointermove',e=>{if(!drag)return;const r=svg.getBoundingClientRect(),dx=(e.clientX-sx)*(640/r.width),dy=(e.clientY-sy)*(400/r.height);if(Math.hypot(dx,dy)>4)moved=true;tx=stx+dx;ty=sty+dy;apply()});
 vp.addEventListener('pointerup',e=>{if(!drag)return;drag=false;vp.classList.remove('drag');if(moved){if(window.ML)ML.award('mm-'+P,3,'Mind map explored');return}
  const b=e.target.closest('.mm-b');if(b){if(vp.classList.contains('mm-recall')){b.classList.toggle('rev');return}const bi=b.dataset.bi;focus=focus===bi?null:bi;$$('.mm-b',g).forEach(x=>x.classList.toggle('dim',focus!==null&&x.dataset.bi!==focus))}});
 vp.addEventListener('pointercancel',()=>{drag=false;vp.classList.remove('drag')});
});

const steps=svg=>{const Rr=$$('rect',svg),Tt=$$('text',svg),A=$$('g path',svg),N=Rr.length;
 const b=Rr.map(r=>[+r.getAttribute('y'),+r.getAttribute('y')+ +r.getAttribute('height')]);
 const own=Tt.map(t=>b.findIndex(([a,z])=>+t.getAttribute('y')>=a&&+t.getAttribute('y')<z));let n=N,tm;
 const ap=()=>{Rr.forEach((r,i)=>r.style.opacity=i<n?1:.12);Tt.forEach((t,j)=>t.style.opacity=own[j]<0||own[j]<n?1:.08);A.forEach((p,j)=>p.style.opacity=(j<N-1?j<n-1:n===N)?1:.1)};
 const c=E('<div class="ctl"><button data-a="p">▶ Play step by step</button><button data-a="a">Show all</button></div>');svg.after(c);
 c.onclick=e=>{const a=e.target.dataset.a;clearInterval(tm);if(a==='a'){n=N;ap()}if(a==='p'){n=0;ap();tm=setInterval(()=>{n++;ap();if(n>=N){clearInterval(tm);if(window.ML)ML.award('anim-'+P,3,'Diagram watched')}},800)}}};
$$('svg[data-steps]').forEach(steps);
})();
