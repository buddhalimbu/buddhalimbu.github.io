/* The terminal: visitors type or tap a command and it answers about the owner. The words and commands come from the dashboard. */
const TM=(()=>{
const sec=$('#term'),box=$('#tm'),log=$('.tmo',box),inp=$('#tmin'),chips=$('.tmc',box),tabs=$('.tmtabs',box),T=()=>D.term,fine=matchMedia('(hover:hover)').matches;
let hist=[],hi=0,job=0,busy=null,style='',started=0,seen=0;
const NT={'All commands':'सबै कमान्ड','My profile':'मेरो प्रोफाइल','About me':'मेरो बारेमा','What I work with':'म के प्रयोग गर्छु','My apps':'मेरा एपहरू','Open an app page':'एपको पृष्ठ खोल्ने','My projects by year':'वर्ष अनुसार परियोजना','My posts':'मेरा पोस्टहरू','Where to find me':'मलाई कहाँ भेट्ने','My photo in letters':'अक्षरले बनेको मेरो फोटो','Change the colours':'रङ फेर्ने','Dark or light':'अँध्यारो वा उज्यालो','Change the language':'भाषा फेर्ने','Time in Nepal':'नेपालको समय','Clean the screen':'स्क्रिन सफा गर्ने','Tap a command to run it.':'चलाउन कुनै कमान्ड थिच्नुहोस्।','Ready':'तयार','Coming soon':'छिट्टै','projects':'परियोजना','Projects':'परियोजना','Apps':'एप'},t=s=>ne()&&NT[s]||s;
const cl=c=>`<button class="cmd" data-cmd="${esc(c)}">${esc(c)}</button>`,total=()=>D.years.reduce((a,y)=>a+y[1],0);
/* ---- answers ---- */
const row=(a,i,b,c,tail,href,im)=>`<a class="ro" href="${esc(href)}">${im||''}<span class="rt"><b>${esc(a)}</b><span>${esc(b)}</span></span>${tail?`<em>${ic(c)}${esc(tail)}</em>`:''}</a>`;
const C={
help:['All commands',()=>`<p>${t('Tap a command to run it.')}</p><div class="hl">${list().map(([c,d])=>`<div>${cl(c)}<span>${esc(t(d))}</span></div>`).join('')}</div>`],
profile:['My profile',()=>`<div class="pf"><div class="pfi">${style==='isl'?`<img src="${esc(CUTS[D.look.hero]||D.look.hero)}" alt="Buddha Limbu">`:'<canvas class="asc" role="img" aria-label="Photo of Buddha made of letters"></canvas>'}</div><dl>${T().rows.filter(r=>r[0]&&r[1]).map(r=>`<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}<div><dt>${t('Projects')}</dt><dd>${total()}</dd></div><div><dt>${t('Apps')}</dt><dd>${D.apps.length}</dd></div><div class="tpal" aria-hidden="true">${pal().map(c=>`<i style="background:${c}"></i>`).join('')}</div></dl></div>`],
about:['About me',()=>`<p class="lg">${esc(LT('about'))}</p><p>${esc(LT('bio'))}</p>`],
skills:['What I work with',()=>`<div class="sk">${T().skills.split('\n').filter(Boolean).map(l=>{const [a,...b]=l.split(':');return`<div><b>${esc(a)}</b><span>${b.join(':').split(',').map(x=>x.trim()).filter(Boolean).map(x=>`<i>${esc(x)}</i>`).join(' ')}</span></div>`}).join('')}</div>`],
apps:['My apps',()=>`<div class="ros">${D.apps.map(a=>row(a.name,0,whatOf(a),a.on?'check':'clock',t(a.on?'Ready':'Coming soon'),'/apps/'+a.id+'/',ico(a))).join('')}</div>`],
open:['Open an app page',q=>{const k=q.toLowerCase(),a=k&&D.apps.find(a=>a.name.toLowerCase().startsWith(k)||a.id===k)||k&&D.apps.find(a=>a.name.toLowerCase().includes(k));if(!a)return`<p>Which app? Tap one.</p><div class="cs">${D.apps.map(a=>cl('open '+a.name.toLowerCase())).join('')}</div>`;setTimeout(()=>{if(view==='home')go('app-'+a.id)},900);return`<p>Opening ${esc(a.name)}</p><div class="ld"><i></i></div>`}],
projects:['My projects by year',()=>{const m=Math.max(1,...D.years.map(y=>y[1]));return`<div class="tyr">${D.years.map((y,i)=>`<div><b>${y[0]}</b><span style="--n:${m}">${Array.from({length:y[1]},(_,j)=>`<i style="--d:${i*70+j*45}ms"></i>`).join('')}</span><em>${y[1]}</em></div>`).join('')}</div><p>${total()} ${t('projects')}</p>`}],
blog:['My posts',()=>`<div class="ros">${live().map(p=>row(p.t,0,p.d,kind(p)[1],'','/blog/'+p.s+'/',`<span class="th">${cov(p)}</span>`)).join('')||'<p>No posts yet.</p>'}</div>`],
contact:['Where to find me',()=>`<div class="ros ln">${D.links.map(l=>row(l.n,0,l.h,'out','',okUrl(l.u)?l.u:'/',`<span class="ico">${ic(l.i)}</span>`)).join('')}</div>`],
photo:['My photo in letters',()=>'<canvas class="asc bigp" role="img" aria-label="Photo of Buddha made of letters"></canvas>'],
theme:['Change the colours',q=>{const h=THEMES.find(x=>x[0]===q.toLowerCase()||x[1].toLowerCase()===q.toLowerCase());if(WB())return'<p>This website is white or black now. Try dark.</p>';if(!D.look.themes)return'<p>Themes are off right now.</p>';if(!h)return`<p>Pick a colour.</p><div class="cs">${THEMES.map(x=>`<button class="cmd" data-cmd="theme ${x[1].toLowerCase()}"><i style="background:${pal(x[0])[4]}"></i>${x[1].toLowerCase()}</button>`).join('')}</div>`;later({id:h[0]});return`<p>The website is now ${esc(h[1])}.</p>`}],
dark:['Dark or light',()=>{if(!D.look.themes&&!WB())return'<p>Themes are off right now.</p>';const d=+!dark();later({dark:d});return`<p>${d?'Dark':'Light'} mode is on.</p>`}],
nepali:['Change the language',()=>{const n=!ne();later({lang:n?'ne':'en'});return`<p>${n?'अब वेबसाइट नेपालीमा छ।':'The website is now in English.'}</p>`}],
time:['Time in Nepal',()=>`<p class="lg">${new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kathmandu',hour:'2-digit',minute:'2-digit'})}</p><p>${new Date().toLocaleDateString('en-GB',{timeZone:'Asia/Kathmandu',weekday:'long',day:'numeric',month:'long'})}, Nepal</p>`],
clear:['Clean the screen',()=>'']};
const AL={ls:'help','?':'help',me:'profile',neofetch:'profile',bio:'about',tech:'skills',work:'projects',posts:'blog',links:'contact',social:'contact',light:'dark',english:'nepali',date:'time',cls:'clear'};
const own=n=>T().own.find(o=>o.c&&o.c.toLowerCase()===n),list=()=>[...Object.entries(C).filter(([k])=>!(k==='nepali'&&!D.look.lang||k==='theme'&&(!D.look.themes||WB())||k==='dark'&&!D.look.themes&&!WB())).map(([k,v])=>[k==='nepali'&&ne()?'english':k==='dark'&&dark()?'light':k,v[0]]),...T().own.filter(o=>o.c).map(o=>[o.c.toLowerCase(),o.d||''])];
const later=o=>setTimeout(()=>{const r=box.getBoundingClientRect();setTheme(o,r.left+r.width/2,r.top+r.height/2)},650);
const dist=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const q=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]!==b[j-1]));p=q}}return d[b.length]};
const answer=s=>{const [n0,...r]=s.split(/\s+/),n=n0.toLowerCase(),q=r.join(' '),o=own(n);if(o)return o.v.split('\n').map(l=>`<p>${fmt(l)}</p>`).join('');
 if(n==='whoami')return`<p>You are a visitor on my website. I am ${esc(D.look.n1)}. Try ${cl('profile')}</p>`;if(n==='login'||n==='admin'){setTimeout(()=>go('admin'),700);return'<p>Opening the owner login.</p>'}if(n==='sudo')return`<p>Only ${esc(D.look.n1)} can do that here.</p>`;if(n==='cat'&&C[q.toLowerCase()])return C[q.toLowerCase()][1]('');
 const k=C[n]?n:AL[n];if(k)return C[k][1](q);const g=[...list().map(x=>x[0]),...Object.keys(AL)].map(c=>[dist(n,c),c]).sort((a,b)=>a[0]-b[0])[0];
 return`<p class="er">There is no command called “${esc(n0.slice(0,30))}”.</p><p>${g[0]<3?`Did you mean ${cl(g[1])}?`:`Type ${cl('help')} to see them all.`}</p>`};
/* ---- running ---- */
const pr=()=>`<span class="pr" aria-hidden="true"><b>${esc(T().user)}</b>@${esc(T().host)}</span>`;
const run=s=>{s=s.trim().slice(0,80);if(!s)return;const n=s.split(/\s+/)[0].toLowerCase();if(hist.at(-1)!==s)hist.push(s);hi=hist.length;
 if(n==='clear'||n==='cls'){log.innerHTML='';mark('');return}
 const e=document.createElement('div');e.className='bk0';e.innerHTML=`<div class="cl0">${pr()}<span>${esc(s)}</span></div><div class="an">${answer(s)}</div>`;let i=0;$$('.an>p,.hl>div,.pf dl>div,.sk>div,.ro,.tyr>div,.cs .cmd',e).forEach(x=>{x.style.setProperty('--i',i++);x.classList.add('ap0')});log.append(e);while(log.children.length>12)log.firstChild.remove();
 $$('canvas.asc',e).forEach(c=>ascii(c));mark(C[n]?n:AL[n]||n);requestAnimationFrame(()=>log.scrollTo({top:e.offsetTop-14,behavior:calm?'instant':'smooth'}))};
const mark=n=>$$('[data-cmd]',box).forEach(b=>b.closest('.tmc,.tmtabs')&&b.classList.toggle('on',b.dataset.cmd===n));
const type=(s,go=1)=>{clearInterval(job);if(busy!=null){busy=null;inp.value=''}if(calm)return run(s);busy=s;let i=0;inp.value='';box.classList.add('ty');job=setInterval(()=>{inp.value=s.slice(0,++i);if(i>=s.length){clearInterval(job);job=setTimeout(()=>{busy=null;inp.value='';box.classList.remove('ty');run(s)},190)}},Math.max(18,46-s.length))};
const stop=()=>{if(busy!=null){clearInterval(job);clearTimeout(job);busy=null;inp.value='';box.classList.remove('ty')}};
$('.tmi',box).addEventListener('submit',e=>{e.preventDefault();if(busy!=null)return;const v=inp.value;inp.value='';run(v)});
inp.addEventListener('pointerdown',stop);
inp.addEventListener('keydown',e=>{if(busy!=null)stop();if(e.key==='ArrowUp'||e.key==='ArrowDown'){if(!hist.length)return;e.preventDefault();hi=clamp(hi+(e.key==='ArrowUp'?-1:1),0,hist.length);inp.value=hist[hi]||''}
 else if(e.key==='Tab'&&inp.value&&!e.shiftKey){const v=inp.value.toLowerCase(),m=[...list().map(x=>x[0]),...D.apps.map(a=>'open '+a.name.toLowerCase()),...THEMES.map(x=>'theme '+x[1].toLowerCase())].find(c=>c.startsWith(v)&&c!==v);if(m){e.preventDefault();inp.value=m}}
 else if(e.key.toLowerCase()==='l'&&e.ctrlKey){e.preventDefault();log.innerHTML=''}});
box.addEventListener('click',e=>{const b=e.target.closest('[data-cmd]');if(b){type(b.dataset.cmd);if(fine)inp.focus({preventScroll:true})}else if(fine&&!e.target.closest('a,button,input')&&!String(getSelection()))inp.focus({preventScroll:true})});
/* ---- the photo made of letters ---- */
const RAMP=".:-=+*o#%@",pics={};
const photo=u=>pics[u]??=new Promise((r,x)=>{const i=new Image;i.onload=()=>r(i);i.onerror=x;i.crossOrigin='anonymous';i.src=u});
const ascii=async(cv,o={})=>{const u=CUTS[D.look.hero]||D.look.hero;let im;try{im=await photo(u)}catch{return}const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;const dpr=Math.min(2,devicePixelRatio||1),cw=o.cell||Math.max(2.6,w/(w<200?48:78)),ch=cw*1.65,gw=Math.floor(w/cw),gh=Math.floor(h/ch);cv.width=w*dpr;cv.height=h*dpr;const g=cv.getContext('2d');g.scale(dpr,dpr);
 const s=document.createElement('canvas');s.width=gw;s.height=gh;const q=s.getContext('2d',{willReadFrequently:true}),cut=!!CUTS[D.look.hero],H0=cut?.4:.7;let sh=im.height*H0,sw=sh*w/h;if(sw>im.width){sw=im.width;sh=sw*h/w}const sx=clamp(im.width*(cut?.4:.5)-sw/2,0,im.width-sw);q.drawImage(im,sx,0,sw,sh,0,0,gw,gh);let px;try{px=q.getImageData(0,0,gw,gh).data}catch{return}
 /* spread the light and dark parts of the photo evenly, so the face stays clear beside a white shirt */
 const P=pal(),cells=[],Lm=new Float32Array(gw*gh).fill(-1),hs=new Float32Array(257);let nn=0;for(let i=0;i<gw*gh;i++){if(px[i*4+3]<110)continue;const l=(px[i*4]*.3+px[i*4+1]*.59+px[i*4+2]*.11)|0;Lm[i]=l;hs[l]++;nn++}for(let i=1;i<257;i++)hs[i]+=hs[i-1];
 const rgb=P.slice(1).map(h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16))),mixc=v=>{const p=clamp(v,0,.999)*(rgb.length-1),j=p|0,f=p-j;return`rgb(${rgb[j].map((c,k)=>Math.round(c+(rgb[j+1][k]-c)*f)).join()})`};
 for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const i=y*gw+x;if(Lm[i]<0)continue;const l0=Lm[i];let m=0,c=0;for(let b=-2;b<3;b++)for(let a=-2;a<3;a++){const q=x+a<0||x+a>=gw?-1:Lm[(y+b)*gw+x+a];if(q>=0){m+=q;c++}}const v=clamp(hs[l0]/nn*.62+l0/255*.38+(l0-m/c)/255*1.5);cells.push({x:x*cw,y:y*ch,c:RAMP[Math.min(9,(.12+v*.88)*10|0)],k:mixc(.1+v*.9),t:(o.wait||120)+y/gh*900+Math.random()*340,s:0})}
 g.font=`${ch*.98}px "Geist Mono",monospace`;g.textBaseline='top';const put=(c,z)=>{g.clearRect(c.x-.3,c.y-.3,cw+.6,ch+.6);g.fillStyle=c.k;g.fillText(z,c.x,c.y)};
 if(calm){cells.forEach(c=>put(c,c.c));return}const id=cv._id=(cv._id||0)+1;let t0=performance.now(),on=1;const tick=n=>{if(cv._id!==id||!cv.isConnected)return;let left=0;const t=n-t0;for(const c of cells){if(c.s===2)continue;left=1;if(t<c.t)continue;if(t<c.t+280){if(Math.random()<.4)put(c,RAMP[Math.random()*10|0])}else{put(c,c.c);c.s=2}}if(left)requestAnimationFrame(tick);else on=0};requestAnimationFrame(tick);
 cv._hit=(X,Y)=>{const t=performance.now()-t0,R=o.r||54;let any=0;for(const c of cells)if(c.s===2&&(c.x-X)**2+(c.y-Y)**2<R*R*(.4+Math.random()*.6)){c.s=1;c.t=t+Math.random()*180;any=1}if(any&&!on){on=1;requestAnimationFrame(tick)}}};
sec.addEventListener('pointermove',e=>{$$('canvas',sec).forEach(c=>{if(!c._hit)return;const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(x>-30&&y>-30&&x<r.width+30&&y<r.height+30)c._hit(x,y)})},{passive:true});
/* ---- drawing the section ---- */
const paintT=()=>{const s=D.look.ts,q=['help','profile','about','skills','apps','projects','blog','contact','photo',WB()?'dark':'theme'].map(c=>[c]),k=[...q.map(x=>x[0]),...T().own.filter(o=>o.c).map(o=>o.c.toLowerCase())];sec.className='sec tm-'+s;
 chips.innerHTML=k.map(c=>`<button data-cmd="${esc(c)}">${esc(c)}</button>`).join('');tabs.innerHTML=[['profile','user'],['apps','phone'],['projects','grip'],['contact','send']].map(([c,i])=>`<button data-cmd="${c}">${ic(i)}${c}</button>`).join('');
 $('.tmi .pr',box).outerHTML=pr();$('.tmn',box).textContent=`${T().user}@${T().host}`;$('.tmme',sec).src=CUTS.office;
 if(started&&s==='full')big();if(s!==style){const was=style;style=s;log.innerHTML='';stop();if(was&&started){started=0;seen=0}}};
let bw=0;const big=()=>{const c=$('.tmbg',sec);bw=innerWidth;ascii(c,{cell:innerWidth<761?4.4:Math.max(6,innerWidth/205),r:80,wait:200})};
const start=()=>{if(started||sec.hidden)return;started=1;box.classList.remove('in');void box.offsetWidth;box.classList.add('in');if(style==='full')big();setTimeout(()=>type(own(T().start.toLowerCase())||C[T().start]?T().start:'help'),style==='isl'&&!calm?1000:450)};
new IntersectionObserver(x=>{if(x[0].isIntersecting)start()},{rootMargin:'0px 0px -32%'}).observe(sec);
addEventListener('resize',()=>{if(started&&style==='full'&&innerWidth!==bw)big()});
$('.tmx',box).innerHTML=ic('erase');$('.tmgo',box).innerHTML=ic('enter');
return{paint:paintT,start,run,type,again(){started=0;log.innerHTML='';setTimeout(start,350)}}})();
