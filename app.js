{
const IC={
bolt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 1 4 14h6.5l-1.5 9L19 10h-6.6z"/></svg>',
coins:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2"><ellipse cx="19" cy="7" rx="9" ry="3.6"/><path d="M10 7v5c0 2 4 3.6 9 3.6s9-1.6 9-3.6V7M10 12v5c0 2 4 3.6 9 3.6s9-1.6 9-3.6v-5"/><ellipse cx="12" cy="20" rx="9" ry="3.6" fill="var(--glass,transparent)"/><path d="M3 20v5c0 2 4 3.6 9 3.6s9-1.6 9-3.6v-5"/></svg>',
moon:'<svg viewBox="0 0 254 264" fill="currentColor"><path d="M205.3 205.6C130 205.6 68.9 144.5 68.9 69.1 68.9 43.9 75.7 20.3 87.7 0 36.4 19.6 0 69.3 0 127.5 0 202.9 61.1 264 136.4 264c50.1 0 93.9-27.1 117.6-67.4-15.2 5.8-31.6 9-48.7 9Z"/></svg>',
moonLine:'<svg viewBox="0 0 254 264" fill="none" stroke="currentColor" stroke-width="16"><path d="M205.3 205.6C130 205.6 68.9 144.5 68.9 69.1 68.9 43.9 75.7 20.3 87.7 0 36.4 19.6 0 69.3 0 127.5 0 202.9 61.1 264 136.4 264c50.1 0 93.9-27.1 117.6-67.4-15.2 5.8-31.6 9-48.7 9Z" transform="translate(12 6) scale(.92)"/></svg>',
x:'<svg viewBox="0 0 24 24" fill="none" stroke="#080a08" stroke-width="2.2" stroke-linecap="round"><path d="M4 4l16 16M20 4 4 20"/></svg>'
};
// colours, numbers and copy taken from the Figma file
const D=[
['matcha-latte','matcha','Matcha Latte',300,65,'TOTAL CAFFEINE / PER CAN',['150','6g','110mg','16g','7g'],'CAFFEINE BLOCKS SLEEP SIGNALS',"Caffeine blocks adenosine receptors in your brain, which can interfere with your body's natural signals for sleepiness.",
 {pill:'#206b50',price:'#206b50',nav:'#243d72',fBg:'#b8dabf',fBorder:'#263c2b',fDiv:'#263c2b',boxFill:'#dde9d9',boxStroke:'#206b50',boxLabel:'#065e40',bigNum:'#006240',fText:'#14271b',fHead:'#20583e',cBtn:'#006240',cText:'#fff',gFill:'#e4edea',gText:'#1b5a43',mDiv:'#a1c1b5',icon:'#1b5a43',buy:'#206b50',rFill:'#f2f6f4',rStroke:'#206b50',rText:'#1b5a43',star:'#e1e4de',accent:'#006240',resFill:'#b8dabf',resStroke:'#206b50',viewBtn:'#006240',popBg:'#e1e4de',popBtn:'#206b50',popText:'#1b5a43'}],
['red-bull','redbull','Red Bull',275,80,'TOTAL CAFFEINE / 250 ML CAN',['110','0g','105mg','29g','0g'],'CAFFEINE STAYS LONGER THAN YOU THINK','Caffeine has an average half-life of approximately 5–6 hours, meaning half of the caffeine consumed may still remain in your system hours later.',
 {pill:'#2d3f80',price:'#db302d',nav:'#243d72',fBg:'#2d3f80',fBorder:'#ffffff',fDiv:'#ffffff',boxFill:'#e0e3ea',boxStroke:'#ffffff',boxLabel:'#2d3f80',bigNum:'#2d3f80',fText:'#ffffff',fHead:'#e0e3ea',cBtn:'#e0e3ea',cText:'#2d3f80',gFill:'#f8e6e5',gText:'#a62422',mDiv:'#e7a6a5',icon:'#a62422',buy:'#c52b29',rFill:'#fcf2f2',rStroke:'#c52b29',rText:'#a62422',star:'#e0e3ea',accent:'#2d3f80',resFill:'#dce4f5',resStroke:'#2d3f80',viewBtn:'#2d3f80',popBg:'#f8e6e5',popBtn:'#c52b29',popText:'#a62422'}],
['monster','monster','Monster',250,150,'TOTAL CAFFEINE / 473 ML CAN',['10','0g','370mg','6g','0g'],'AFTERNOON CAFFEINE CAN AFFECT NIGHTTIME SLEEP','Drinking caffeine in the afternoon or evening can make it harder to fall asleep because its stimulating effects can persist for several hours.',
 {pill:'#536c8c',price:'#111821',nav:'#536c8c',fBg:'#bccae2',fBorder:'#111821',fDiv:'#080a08',boxFill:'#d5dff1',boxStroke:'#536c8c',boxLabel:'#536c8c',bigNum:'#111821',fText:'#111821',fHead:'#111821',cBtn:'#536c8c',cText:'#fff',gFill:'#e2e3e4',gText:'#0e141c',mDiv:'#9b9ea2',icon:'#0e141c',buy:'#111821',rFill:'#f1f1f2',rStroke:'#111821',rText:'#0e141c',star:'#e3e6ec',accent:'#536c8c',resFill:'#d2dded',resStroke:'#536c8c',viewBtn:'#536c8c',popBg:'#e2e3e4',popBtn:'#111821',popText:'#0e141c'}],
['cold-brew','coldbrew','Cold Brew',384,175,'TOTAL CAFFEINE / 325 ML BOTTLE',['15','0g','0mg','2g','1g'],'CAFFEINE CAN REDUCE TOTAL SLEEP TIME','A systematic review found that caffeine consumption was associated with an average reduction of approximately 45 minutes of total sleep time.',
 {pill:'#6b4447',price:'#38252b',nav:'#6b4447',fBg:'#d4bbb4',fBorder:'#38252b',fDiv:'#6b4447',boxFill:'#e8deda',boxStroke:'#6b4447',boxLabel:'#6b4447',bigNum:'#38252b',fText:'#38252b',fHead:'#38252b',cBtn:'#6b4447',cText:'#fff',gFill:'#e7e5e6',gText:'#2f1f24',mDiv:'#aba3a6',icon:'#2f1f24',buy:'#38252b',rFill:'#f3f2f2',rStroke:'#38252b',rText:'#2f1f24',star:'#e8deda',accent:'#6b4447',resFill:'#dcc9c2',resStroke:'#6b4447',viewBtn:'#6b4447',popBg:'#e7e5e6',popBtn:'#38252b',popText:'#2f1f24'}],
['black-tea','blacktea','Black tea',400,50,'TOTAL CAFFEINE / 473 ML BOTTLE',['40','0g','25mg','11g','0g'],'CAFFEINE CAN MAKE IT HARDER TO FALL ASLEEP','Research found that caffeine increased the time it took participants to fall asleep by an average of approximately 9 minutes.',
 {pill:'#2c607a',price:'#a4492c',nav:'#2c607a',fBg:'#cde6f1',fBorder:'#173b4a',fDiv:'#2c607a',boxFill:'#e7f0f3',boxStroke:'#2c607a',boxLabel:'#2c607a',bigNum:'#173b4a',fText:'#173b4a',fHead:'#173b4a',cBtn:'#2c607a',cText:'#fff',gFill:'#f4e9e6',gText:'#8a3d25',mDiv:'#d9b3a6',icon:'#8a3d25',buy:'#a4492c',rFill:'#faf4f2',rStroke:'#a4492c',rText:'#8a3d25',star:'#e7f0f3',accent:'#2c607a',resFill:'#cde6f1',resStroke:'#2c607a',viewBtn:'#2c607a',popBg:'#f4e9e6',popBtn:'#a4492c',popText:'#8a3d25'},'CAFFEINE AVOIDED / 16 FL OZ'],
['diet-coke','dietcoke','Diet Coke',300,46,'TOTAL CAFFEINE / 355 ML CAN',['0','0g','40mg','0g','0g'],'YOUR SLEEP MAY BECOME LESS DEEP','Caffeine consumption has been associated with reduced deep sleep and increased light sleep, potentially affecting the restorative quality of your rest.',
 {pill:'#536477',price:'#d42d3b',nav:'#536477',fBg:'#dce2eb',fBorder:'#111821',fDiv:'#536477',boxFill:'#eceff2',boxStroke:'#536477',boxLabel:'#536477',bigNum:'#111821',fText:'#111821',fHead:'#111821',cBtn:'#536477',cText:'#fff',gFill:'#f7e5e7',gText:'#a0222d',mDiv:'#e4a5aa',icon:'#a0222d',buy:'#bf2935',rFill:'#fbf2f3',rStroke:'#bf2935',rText:'#a0222d',star:'#eceff2',accent:'#536477',resFill:'#dce2eb',resStroke:'#536477',viewBtn:'#536477',popBg:'#f7e5e7',popBtn:'#bf2935',popText:'#a0222d'}],
['green-tea','greentea','Green tea',359,60,'APPROX. CAFFEINE / 500 ML BOTTLE',['5','0g','75mg','1g','0g'],'CAFFEINE CAN DISRUPT YOUR BODY CLOCK',"Research suggests that evening caffeine consumption can delay your body's natural circadian rhythm, shifting the timing of your sleep-wake cycle.",
 {pill:'#65712a',price:'#527b32',nav:'#65712a',fBg:'#e0e7c3',fBorder:'#25361b',fDiv:'#65712a',boxFill:'#edf0df',boxStroke:'#65712a',boxLabel:'#65712a',bigNum:'#25361b',fText:'#25361b',fHead:'#25361b',cBtn:'#65712a',cText:'#fff',gFill:'#e9eee6',gText:'#3e5d26',mDiv:'#b3c2a7',icon:'#3e5d26',buy:'#4a6f2d',rFill:'#f4f6f2',rStroke:'#4a6f2d',rText:'#3e5d26',star:'#edf0df',accent:'#65712a',resFill:'#e0e7c3',resStroke:'#65712a',viewBtn:'#65712a',popBg:'#e9eee6',popBtn:'#4a6f2d',popText:'#3e5d26'},'APPROX. CAFFEINE AVOIDED','APPROX. MG AVOIDED'],
['celsius','celsius','Celsius',247,200,'TOTAL CAFFEINE / 355 ML CAN',['10','0g','5mg','0g','0g'],"CAFFEINE DOESN'T REPLACE SLEEP",'Although caffeine can temporarily increase alertness, it cannot provide the cognitive benefits and decision-making abilities that adequate sleep provides.',
 {pill:'#a44437',price:'#b44f43',nav:'#a44437',fBg:'#f1d8c8',fBorder:'#402b28',fDiv:'#a44437',boxFill:'#f4e6da',boxStroke:'#a44437',boxLabel:'#a44437',bigNum:'#402b28',fText:'#402b28',fHead:'#402b28',cBtn:'#392722',cText:'#fff',gFill:'#f6eae8',gText:'#974238',mDiv:'#dfb5b0',icon:'#974238',buy:'#b44f43',rFill:'#fbf4f4',rStroke:'#b44f43',rText:'#974238',star:'#f4e6da',accent:'#a44437',resFill:'#f5ddd0',resStroke:'#a44437',viewBtn:'#a44437',popBg:'#f6eae8',popBtn:'#b44f43',popText:'#974238'},null,null,'Product Detected · Mango Lemonade',true],
['latte','latte','Latte',299,190,'TOTAL CAFFEINE / 325 ML CAN',['140','6g','190mg','18g','7g'],'LESS SLEEP CAN CREATE A CYCLE OF CAFFEINE RELIANCE','Insufficient sleep can lead people to consume caffeine to stay alert, while caffeine can further interfere with their subsequent sleep.',
 {pill:'#735a43',price:'#947052',nav:'#735a43',fBg:'#e6e1d2',fBorder:'#283451',fDiv:'#735a43',boxFill:'#f0ebe0',boxStroke:'#735a43',boxLabel:'#735a43',bigNum:'#283451',fText:'#283451',fHead:'#283451',cBtn:'#735a43',cText:'#fff',gFill:'#f0ece9',gText:'#70553e',mDiv:'#ccbeb3',icon:'#70553e',buy:'#85654a',rFill:'#f8f6f4',rStroke:'#85654a',rText:'#70553e',star:'#f0ebe0',accent:'#735a43',resFill:'#e7e1d3',resStroke:'#735a43',viewBtn:'#735a43',popBg:'#f0ece9',popBtn:'#85654a',popText:'#70553e'}]
].map(r=>({slug:r[0],img:r[1],name:r[2],cents:r[3],mg:r[4],per:r[5],nut:r[6],head:r[7],body:r[8],c:r[9],avoid:r[10]||'CAFFEINE AVOIDED',mgLabel:r[11]||'MG AVOIDED',detected:r[12]||'Product Detected',grad:!!r[13]}));
const NUT=['Calories','Total Fat','Sodium','Total Carbohydrate','Protein'];
const KEY='restReserve.v1';
const blank={credits:0,cents:0,mg:0,purchases:0,rests:null};
const load=()=>{try{return Object.assign({},blank,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){return {...blank}}};
const save=s=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
const $=s=>document.querySelector(s);
const app=$('#app');
const money=c=>'$'+(c%100?(c/100).toFixed(2):c/100);
const pad=n=>String(n).padStart(2,'0');
const vars=c=>Object.entries(c).map(([k,v])=>`--${k}:${v}`).join(';');
// starburst outline, 24 points
const clip='polygon('+Array.from({length:48},(_,i)=>{const a=i*Math.PI/24-Math.PI/2,r=i%2?40:50;return `${(50+r*Math.cos(a)).toFixed(2)}% ${(50+r*Math.sin(a)).toFixed(2)}%`}).join(',')+')';
document.documentElement.style.setProperty('--clip',clip);

let d=null,flow=null;
function show(html,bg){app.innerHTML=html;document.body.style.background=bg||'#fff';window.scrollTo(0,0)}

function detected(){
 show(`<section class="screen pad" style="${vars(d.c)}">
  <div class="det-head"><img src="assets/${d.img}-num.png" alt=""><div class="pill">${d.detected}</div></div>
  <h1 class="anton det-name${d.grad?' grad':''}">${d.name}</h1>
  <div class="hero stage" role="img" aria-label="${d.name}"><div class="spinner">${['face','face back'].map(c=>`<img class="${c}" src="assets/${d.img}-cutout.png" data-photo="assets/${d.img}-product.jpg" alt="" onerror="cutoutFallback(this)">`).join('')}</div></div>
  <div class="price-row"><span class="anton price">${money(d.cents)}</span><span class="refuel">Really need to refuel?</span></div>
  <button class="outline" id="go">VIEW CAFFEINE CONTENT</button></section>`);
 $('#go').onclick=facts;
 make3D($('.stage'),[`assets/${d.img}-cutout.png`,`${d.img}-cutout.png`]);
}
window.cutoutFallback=function(el){
 const s=el.getAttribute('src');
 if(s.startsWith('assets/')&&s.endsWith('-cutout.png')){el.src=s.slice(7);return}
 el.onerror=null;el.closest('.stage').classList.add('photo');el.src=el.dataset.photo;
};
function make3D(host,src){
 if(!host||!window.THREE)return;
 const list=[].concat(src),img=new Image();
 img.onload=()=>{try{build()}catch(e){host.classList.remove('is3d')}};
 img.onerror=()=>{if(list.length)img.src=list.shift()};
 img.src=list.shift();
 function build(){
  const T=window.THREE,W=img.naturalWidth,H=img.naturalHeight;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const cx=cv.getContext('2d');cx.drawImage(img,0,0);
  const px=cx.getImageData(0,0,W,H).data;
  // outline of the drink, row by row
  const ROWS=Math.min(180,H-1),prof=[];
  for(let i=0;i<=ROWS;i++){
   const y=Math.round(i/ROWS*(H-1));let L=-1,R=-1;
   for(let x=0;x<W;x++){if(px[(y*W+x)*4+3]>110){if(L<0)L=x;R=x}}
   prof.push(L<0?null:{y,c:(L+R+1)/2,r:(R-L+1)/2});
  }
  for(let i=0;i<prof.length;i++)if(!prof[i]){const n=prof.slice(i).find(Boolean)||prof.slice(0,i).reverse().find(Boolean);prof[i]={...n,y:Math.round(i/ROWS*(H-1))}}
  const sm=prof.map((p,i)=>{const a=prof[Math.max(0,i-1)],b=prof[Math.min(prof.length-1,i+1)];return {y:p.y,c:(a.c+p.c+b.c)/3,r:(a.r+p.r*2+b.r)/4}});
  const S=2/H,SEG=56;
  const tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;
  const mat=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide,alphaTest:.4});
  function half(t0,t1,back){
   const pos=[],uv=[],idx=[];
   sm.forEach(p=>{for(let j=0;j<=SEG;j++){const t=t0+(t1-t0)*j/SEG,s=Math.sin(t);
    pos.push(p.r*S*s,(H/2-p.y)*S,p.r*S*Math.cos(t));
    uv.push((p.c+(back?-1:1)*p.r*s)/W,1-p.y/H)}});
   for(let i=0;i<sm.length-1;i++)for(let j=0;j<SEG;j++){const a=i*(SEG+1)+j,b=a+SEG+1;idx.push(a,b,a+1,b,b+1,a+1)}
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   g.setIndex(idx);g.computeVertexNormals();return new T.Mesh(g,mat);
  }
  const drink=new T.Group();
  drink.add(half(-Math.PI/2,Math.PI/2,false),half(Math.PI/2,Math.PI*1.5,true));
  // top cap in the colour of the rim
  const top=sm[2],row=cx.getImageData(Math.round(top.c-top.r*.5),top.y,Math.max(1,Math.round(top.r)),1).data;
  let r=0,g=0,b=0,n=0;for(let i=0;i<row.length;i+=4)if(row[i+3]>110){r+=row[i];g+=row[i+1];b+=row[i+2];n++}
  if(n){const cap=new T.Mesh(new T.CircleGeometry(sm[0].r*S,SEG),new T.MeshLambertMaterial({color:new T.Color(`rgb(${r/n|0},${g/n|0},${b/n|0})`).convertSRGBToLinear()}));
   cap.rotation.x=-Math.PI/2;cap.position.y=(H/2-sm[0].y)*S-0.002;drink.add(cap)}
  const scene=new T.Scene();scene.add(drink);
  scene.add(new T.AmbientLight(0xffffff,.78));
  const key=new T.DirectionalLight(0xffffff,.55);key.position.set(-2.2,1.6,3);scene.add(key);
  const rim=new T.DirectionalLight(0xffffff,.35);rim.position.set(3,.5,-2);scene.add(rim);
  const w=host.clientWidth,h=host.clientHeight;
  const cam=new T.PerspectiveCamera(26,w/h,.1,50);
  const d=(1.1/.9)/Math.tan(13*Math.PI/180);cam.position.set(0,.42,d);cam.lookAt(0,-.02,0);
  const ren=new T.WebGLRenderer({antialias:true,alpha:true});
  ren.outputEncoding=T.sRGBEncoding;ren.setPixelRatio(Math.min(2,devicePixelRatio||1));ren.setSize(w,h,false);
  tex.anisotropy=ren.capabilities.getMaxAnisotropy();
  const el=ren.domElement;el.className='drink3d';host.appendChild(el);host.classList.add('is3d');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let spin=0,last=performance.now(),drag=null,vel=0;
  el.addEventListener('pointerdown',e=>{drag={x:e.clientX};vel=0;el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;drag.x=e.clientX;spin+=dx*.012;vel=dx*.012});
  const up=()=>{drag=null};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  const ro=new ResizeObserver(()=>{const W2=host.clientWidth,H2=host.clientHeight;if(!W2)return;ren.setSize(W2,H2,false);cam.aspect=W2/H2;cam.updateProjectionMatrix()});ro.observe(host);
  (function tick(t){
   if(!el.isConnected){ro.disconnect();ren.dispose();tex.dispose();return}
   const dt=Math.min(.05,(t-last)/1000);last=t;
   if(!drag){if(Math.abs(vel)>.0005){spin+=vel;vel*=.94}else if(!still)spin+=dt*(Math.PI*2/6)}
   drink.rotation.y=spin;ren.render(scene,cam);requestAnimationFrame(tick);
  })(last);
 }
}
function facts(){
 show(`<section class="screen facts" style="${vars(d.c)}"><div class="label-box">
  <img src="assets/${d.img}-head.png" alt="Caffeine Facts"><div class="bar"></div>
  <div class="cbox"><p>${d.per}</p><div class="big anton"><b>${d.mg}</b><i>MG</i></div></div>
  <div class="nut">${NUT.map((n,i)=>`<div><span>${n}</span><span>${d.nut[i]}</span></div>`).join('')}</div>
  <div class="thin"></div>
  <div class="dyk"><div><h3>${d.head}</h3><p>${d.body}</p></div><img src="assets/${d.img}-illus.svg" alt=""></div>
  </div><button class="fill-btn cont" id="go">CONTINUE →</button></section>`,d.c.fBg);
 $('#go').onclick=purchase;
}
function purchase(){
 const p=money(d.cents);
 show(`<section class="screen pad" style="${vars(d.c)}">
  <img class="p-num" src="assets/${d.img}-pnum.png" alt="">
  <h1 class="anton p-name${d.grad?' grad':''}">${d.name}</h1>
  <div class="p-row"><span class="anton price">${p}</span><span class="refuel">Really need to refuel?</span></div>
  <div class="glance">
   <div>${IC.bolt}<b class="anton">${d.mg} MG</b><small>CAFFEINE</small></div><hr>
   <div>${IC.coins}<b class="anton">+${p}</b><small>POTENTIAL<br>SAVINGS</small></div><hr>
   <div>${IC.moon}<b class="anton">+1</b><small>REST<br>CREDIT</small></div></div>
  <button class="choice buy" id="buy"><b>PURCHASE</b><span>SPEND ${p}</span></button>
  <button class="choice rest" id="rest"><b>CHOOSE REST</b><span>SAVE ${p}    ·    +1 REST CREDIT</span></button>
  </section>`);
 $('#buy').onclick=()=>flow.warned?bought():lost();
 $('#rest').onclick=chooseRest;
}
function lost(){
 flow.warned=true;
 const v=document.createElement('div');v.className='veil';v.style.cssText=vars(d.c);
 v.innerHTML=`<div class="pop" role="dialog" aria-modal="true" aria-label="You just lost">
  <button class="x" aria-label="Close">${IC.x}</button>
  <img src="assets/lost-title.svg" alt="You just lost…"><div class="rule"></div>
  <div class="lost"><div style="flex-direction:column"><div>${IC.moonLine}<b class="anton">-1</b></div><small>REST CREDIT</small></div>
  <div style="flex-direction:column"><div>${IC.coins}<b class="anton">-${money(d.cents)}</b></div><small>POTENTIAL SAVINGS</small></div></div>
  <div class="rule"></div><button class="fill-btn">TRY AGAIN</button></div>`;
 const close=()=>v.remove();
 v.querySelector('.x').onclick=close;v.querySelector('.fill-btn').onclick=close;
 v.onclick=e=>{if(e.target===v)close()};
 document.body.appendChild(v);v.querySelector('.fill-btn').focus();
}
function bought(){
 let loss=null;
 if(!flow.done){const s=load();
  loss={credits:Math.min(1,s.credits),cents:Math.min(d.cents,s.cents),mg:Math.min(d.mg,s.mg)};
  s.credits-=loss.credits;s.cents-=loss.cents;s.mg-=loss.mg;s.purchases++;
  save(s);flow.done=true}
 reserve(loss);
}
function chooseRest(){
 let s=load();
 if(!flow.done){s.rests=(s.rests??s.credits)+1;s.credits++;s.cents+=d.cents;s.mg+=d.mg;save(s);flow.done=true}
 show(`<section class="screen pad" style="${vars(d.c)};padding-inline:calc(35*var(--u))">
  <div class="burst"><h2>REST<br>UNLOCKED!</h2><p>${d.avoid}</p><div class="big anton"><b>${d.mg}</b><i>MG</i></div><p class="plus">+ 1 REST CREDIT</p></div>
  <div class="reserve"><div><h4>REST RESERVE</h4><hr>
   <div class="trio"><div><b class="anton">${pad(s.credits)}</b><small>REST CREDIT</small></div><div><b class="anton">${s.mg.toLocaleString()}</b><small>${d.mgLabel}</small></div><div><b class="anton">${money(s.cents)}</b><small>MONEY SAVED</small></div></div></div></div>
  <button class="fill-btn view" id="go">VIEW REST RESERVE</button></section>`);
 $('#go').onclick=reserve;
}
function reserve(loss){
 const s=load();const rests=s.rests??s.credits;
 const lost=loss&&(loss.credits||loss.cents||loss.mg);
 const lossLine=loss?`<div class="lossnote"><b>YOU PURCHASED ${d.name.toUpperCase()}.</b><span>${lost?`-${loss.credits} REST CREDIT · -${money(loss.cents)} · -${loss.mg} MG`:'NO REST CREDITS EARNED'}</span></div>`:'';
 show(`<section class="dash-wrap"><div class="dash">
  <button class="dash-x" id="exit" aria-label="Exit">${IC.x}</button>
  <h1>REST RESERVE</h1><hr>
  ${lossLine}<div class="dbox dtop"><small>TOTAL REST CREDITS</small><b class="anton">${pad(s.credits)}</b><p>YOU CHOSE TO REST ${rests} TIME${rests===1?'':'S'}.</p></div>
  <div class="dlow"><div class="dbox"><b class="anton">${(s.cents/100).toFixed(2)}</b><small>MONEY SAVED</small></div>
   <div class="dbox"><b class="anton">${s.mg.toLocaleString()}</b><sub>MG</sub><small>CAFFEINE AVOIDED</small></div></div>
  <p class="every">EVERY REST COUNTS.</p>
  <div class="again"><b>READY FOR ANOTHER?</b><span>TAP ON ANOTHER DRINK TO CONTINUE</span></div>
  </div></section>`);
 $('#exit').onclick=exitSite;
}
function exitSite(){
 try{window.close()}catch(e){}
 setTimeout(()=>{if(window.closed)return;
  show(`<section class="dash-wrap"><div class="dash bye">
   <h1>SEE YOU NEXT TIME.</h1><hr>
   <p class="every">YOUR REST RESERVE IS SAVED ON THIS PHONE.</p>
   <div class="again"><b>YOU CAN CLOSE THIS TAB NOW</b><span>TAP ANOTHER DRINK ANYTIME TO CONTINUE</span></div>
   </div></section>`)},200);
}
function route(){
 const q=new URLSearchParams(location.search).get('d');
 const key=(location.hash.replace('#','')||document.body.dataset.drink||q||'').toLowerCase();
 if(key==='reset'){save({...blank});history.replaceState(null,'',location.pathname+'#reserve');reserve();return}
 d=D.find(x=>x.slug===key);
 if(!d){reserve();return}
 flow={warned:false,done:false};
 detected();
}
addEventListener('hashchange',route);
route();
}
