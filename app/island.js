/* The motion engine of Top Island (Stage.kt and IslandController.kt), moved to the web.
   One spring for everything: stiffness 290, bounciness 27. Each item keeps its own black shape while it
   travels between the pill, the circles and the box, and its content scales and cross-fades with it. */
const K=290,DAMP=1-.27*.6,GAP=6,clip01=x=>x<0?0:x>1?1:x;
class Spring{constructor(v=0){this.v=v;this.t=v;this.s=0}snap(v){this.v=this.t=v;this.s=0}restart(a,b){this.v=a;this.t=b;this.s=0}
 step(sec){const c=2*DAMP*Math.sqrt(K);while(sec>0){const d=Math.min(sec,.001);this.s+=(K*(this.t-this.v)-c*this.s)*d;this.v+=this.s*d;sec-=d}}
 settle(e){if(Math.abs(this.t-this.v)>e||Math.abs(this.s)>e*20)return false;this.v=this.t;this.s=0;return true}}
class Isle{constructor(host){this.el=document.createElement('div');this.el.className='blob';host.append(this.el);for(const k of['cx','y','w','h','r'])this[k]=new Spring;this.p=new Spring(1);this.faces=[];this.cur=null;this.key='';this.shown=false;this.a0=this.a1=0;this.tall=this.wide=-1;this.age=this.hold=0}
 rect(){return{x:this.cx.v-this.w.v/2,y:this.y.v,w:this.w.v,h:this.h.v}}
 fade(){this.a0=this.alpha();this.faces.forEach(f=>f.a0=f.a);this.p.restart(0,1)}
 alpha(){const p=this.p.v;return this.leaving?this.a0*(1-clip01((p-.6)/.35)):this.a0+(this.a1-this.a0)*clip01(p/.4)}
 spawn(R,r){this.faces.forEach(f=>f.el.remove());this.faces=[];this.cur=null;this.cx.snap(R.x+R.w/2);this.y.snap(R.y);this.w.snap(R.w);this.h.snap(R.h);this.r.snap(r);this.a0=this.a1=0;this.p.snap(1);this.leaving=false;this.shown=true;this.el.style.display='block'}
 face(key,mode,html,nw,nh){if(this.cur&&this.cur.key===key&&this.cur.mode===mode&&this.shown){this.cur.nw=nw;if(nh)this.cur.nh=nh;return this.cur}
  const el=document.createElement('div');el.className='face f-'+mode;el.innerHTML=html;this.el.append(el);if(mode==='box'){el.style.width=nw+'px';nh=el.offsetHeight}
  const f={el,key,mode,nw,nh,a:0,a0:0};this.faces.forEach(x=>{x.a0=x.a;x.el.inert=true});this.faces.push(f);while(this.faces.length>3)this.faces.shift().el.remove();this.cur=f;this.fade();return f}
 go(R,r,o={}){const same=this.T&&['x','y','w','h'].every(k=>this.T[k]===R[k])&&(this.tall>=0||this.wide>=0);this.T=R;this.nr=r;if(!same){this.tall=o.tall||-1;this.wide=o.wide||-1}if(o.hold){this.hold=o.hold;this.age=0}this.cx.t=R.x+R.w/2;if(this.wide<0)this.w.t=R.w;if(this.tall<0)this.tallNow();if(this.a1!==1||this.leaving){this.fade();this.leaving=false;this.a1=1}this.shown=true}
 tallNow(){this.tall=-1;this.y.t=this.T.y;this.h.t=this.T.h;this.r.t=this.nr}
 leave(R,r){if(!this.shown||!this.key)return;this.key='';this.tall=this.wide=-1;this.cx.t=R.x+R.w/2;this.y.t=R.y;this.w.t=R.w;this.h.t=R.h;this.r.t=r;this.fade();this.leaving=true;this.a1=0;this.faces.forEach(f=>f.el.inert=true)}
 step(dt){if(!this.shown)return false;this.age+=dt;if(this.tall>=0&&(this.tall-=dt)<0)this.tallNow();if(this.wide>=0&&(this.wide-=dt)<0){this.wide=-1;this.w.t=this.T.w}
  const L=[this.cx,this.y,this.w,this.h,this.r];[...L,this.p].forEach(s=>s.step(dt));let done=this.p.settle(.002);if(this.tall>=0||this.wide>=0)done=false;if(this.hold>0){if(this.age>this.hold+.25)this.hold=0;else done=false}L.forEach(s=>{if(!s.settle(.25))done=false});
  if(done){if(this.leaving){this.shown=false;this.el.style.display='none'}this.faces.filter(f=>f!==this.cur).forEach(f=>f.el.remove());this.faces=this.faces.filter(f=>f===this.cur)}this.apply();return !done}
 jump(){if(this.tall>=0)this.tallNow();if(this.wide>=0){this.wide=-1;this.w.t=this.T.w}this.hold=0;for(const k of['cx','y','w','h','r','p'])this[k].snap(this[k].t);this.step(0)}
 apply(){const w=Math.max(1,this.w.v),h=Math.max(1,this.h.v),p=this.p.v,s=this.el.style;s.transform=`translate(${this.cx.v-w/2}px,${this.y.v}px)`;s.width=w+'px';s.height=h+'px';s.borderRadius=Math.min(Math.max(0,this.r.v),h/2)+'px';s.opacity=this.alpha();
  for(const f of this.faces){f.a=this.leaving?f.a0*(1-clip01(p/.5)):f===this.cur?f.a0+(1-f.a0)*clip01((p-.25)/.72):f.a0*(1-clip01(p/.7));if(f===this.cur&&!this.leaving&&this.hold>0)f.a=Math.min(f.a,clip01((this.age-this.hold)/.22));
   const e=f.el.style;let z,x=0,y;if(f.mode==='sq'){e.width=f.nw+'px';e.height=f.nh+'px';z=.85+.15*f.a;x=w/2-f.nw*z/2;y=h/2-f.nh*z/2}else if(f.mode==='box'){z=w/f.nw;y=Math.max(0,(h-f.nh*z)/2)}else{z=h/f.nh;e.width=(f.mode==='mini'?f.nh:Math.max(1,w/z))+'px';e.height=f.nh+'px';y=0}
   e.transform=`translate(${x}px,${y}px) scale(${z})`;e.opacity=f.a}}}

const ISL=(()=>{const host=$('#isl'),bl=[new Isle(host),new Isle(host),new Isle(host)];let [m,o,t]=bl,first='nav',open=false,quick=null,info=null,wasSq=false,list=[],run=false,last=0,tm=0,sig='';
 const frame=now=>{const dt=last?Math.min(.034,(now-last)/1000):1/120;last=now;let mv=false;for(const b of bl)if(b.step(dt))mv=true;if(mv)requestAnimationFrame(frame);else run=false};
 const go=()=>{if(calm){bl.forEach(b=>b.jump());return}if(!run){run=true;last=0;requestAnimationFrame(frame)}};
 const layout=()=>{const W=innerWidth,wide=W>860,HD=!!window.HDR?.on,PH=wide?50:44,TOP=HD?84:wide?16:10,compact=HD?120:wide?Math.min(W-60,790):Math.min(W*.78,350),big=Math.min(W*.93,wide?470:480);
  const its=[...list],i=Math.max(0,its.findIndex(x=>x.k===first)),seq=[...its.slice(i),...its.slice(0,i)],main=seq[0],others=HD?[]:seq.slice(1),B=open&&!quick&&!info,sq=!!quick,left=wasSq&&!sq;wasSq=sq;
  if(!main)return;const side=others[0],third=others.length>1?others[others.length-1]:null,circle=PH+GAP,n=B?(third?1:0):Math.min(others.length,2);
  const mk=quick?'quick':info?'info':main.k,keys=[mk,side?.k,third?.k],before=[m,o,t],R=[null,null,null];
  for(let j=0;j<3;j++)R[j]=before.find(b=>b.shown&&b.key&&b.key===keys[j]&&!R.includes(b))||null;for(let j=0;j<3;j++)if(!R[j]){const free=before.filter(b=>!R.includes(b));R[j]=free.includes(before[j])&&!keys.includes(before[j].key)?before[j]:free.find(b=>!b.shown)||free[0]}
  const b0=before[0];[m,o,t]=R;const shift=n!==1?0:-circle/2,at=(w,s)=>({x:W/2+s-w/2,y:TOP,w,h:PH}),pw=it=>Math.max(120,Math.min(compact,it?.w||compact)-(it?.w?0:n*circle));
  if(!m.shown)m.spawn(b0.shown&&b0.key?b0.rect():at(120,shift),PH/2);
  let r,c;if(B){m.face(main.k+(main.bv||''),'box',main.box(),big);const h=m.cur.nh;r={x:W/2-big/2,y:side?TOP+PH+7:TOP,w:big,h};c=Math.min(30,h/2)}
  else if(sq){const z=Math.min(150,142*Math.min(W,430)/390);r={x:W/2-z/2,y:TOP-1,w:z,h:z};c=z*.3;m.face('q'+quick.id,'sq',quick.html,z,z)}
  else{const w=info?Math.min(W*.86,W-24-((side?1:0)+(third?1:0))*(PH+10),400):pw(main);r=at(w,info?shift:shift);c=PH/2;info?m.face('i'+info.id,'pill',info.html,w,PH):m.face(main.k+main.v,'pill',main.pill(),w,PH)}
  m.key=mk;m.go(r,c,sq?{tall:.1,hold:.24}:left?{tall:.06,wide:B?0:.24,hold:.26}:{});
  const pr=B?(side?at(pw(side),shift):at(120,0)):r,ca=l=>({x:l?pr.x-circle:pr.x+pr.w+GAP,y:TOP,w:PH,h:PH}),end=l=>{const q=sq||left?PH/2:0;return{x:l?pr.x+q:pr.x+pr.w-PH-q,y:TOP,w:PH,h:PH}};
  const place=(b,it,pill,l)=>{if(!it){b.leave(pill?pr:end(l),PH/2);return}if(!b.shown){const f=pill?pr:end(l),q=PH*.3;b.spawn({x:f.x+f.w/2-q,y:f.y+f.h/2-q,w:2*q,h:2*q},q)}b.face(it.k+(pill?it.v:it.mv??it.v),pill?'pill':'mini',pill?it.pill():it.mini(),pill?pr.w:PH,PH);b.key=it.k;b.go(pill?pr:ca(l),PH/2)};
  place(o,side,B,false);place(t,third,false,!B);(B?[m,t,o]:[t,o,m]).forEach((b,j)=>b.el.style.zIndex=j+1);
  host.classList.toggle('open',B);host.classList.toggle('hq',HD&&!B&&!quick&&!info);go()};
 const api={get open(){return open},get main(){return first},
  set(items){list=items;if(!list.some(x=>x.k===first)){first=list[0].k;open=false}const s=list.map(x=>x.k+x.v+(x.mv??'')+(x.bv||'')).join('|');if(s!==sig){sig=s;layout()}api.tick()},
  tick(){},layout,
  expand(k,kb){quick=info=null;clearTimeout(tm);if(open&&first===k){api.close();return}first=k;open=true;layout();kb&&setTimeout(()=>bl.find(b=>b.key===k)?.cur?.el.querySelector('button,a')?.focus({preventScroll:true}),60)},
  close(){if(!open)return;open=false;first='nav';layout()},
  swap(d){if(list.length<2)return;const i=list.findIndex(x=>x.k===first);first=list[(i+d+list.length)%list.length].k;layout()},
  square(html,ms=1700){quick={id:Date.now(),html};open=false;layout();clearTimeout(tm);tm=setTimeout(()=>{quick=null;layout()},ms)},
  info(ic0,text,ms=3000){info={id:Date.now(),html:`<span class="pi">${ic0}</span><span class="pt">${esc(text)}</span>`};open=false;layout();clearTimeout(tm);tm=setTimeout(()=>{info=null;layout()},ms)},
  reset(){sig='';bl.forEach(b=>{b.key='';b.cur=null;b.shown=false;b.el.style.display='none';b.faces.forEach(f=>f.el.remove());b.faces=[]});open=false;quick=info=null;first='nav';wasSq=false}};
 /* taps and swipes, as in the app: tap opens, swipe up closes, swipe sideways switches */
 let D0=null;/* a finger tap acts as soon as the finger lifts, and the click the phone may send later is ignored. Some phones never send that click while things are moving. */
 let ate=-1e4,ax=0,ay=0;const press=(b,at)=>{if(!b||!b.cur||b.cur.mode==='sq')return;if(b.cur.mode==='box'){const k=at?.closest?.('a,button');if(k&&host.contains(k))k.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:ax,clientY:ay,detail:1}));return}const it=list.find(x=>x.k===b.key);if(!it)return;if(it.tap&&b.cur.mode==='mini')it.tap();else api.expand(b.key)};
 addEventListener('click',e=>{if(e.isTrusted&&e.detail>0&&performance.now()-ate<700&&Math.hypot(e.clientX-ax,e.clientY-ay)<30){e.preventDefault();e.stopImmediatePropagation()}},true);
 host.addEventListener('pointerdown',e=>{const b=bl.find(b=>b.el.contains(e.target));D0={x:e.clientX,y:e.clientY,b,at:e.target,t:e.pointerType}});host.addEventListener('pointercancel',()=>D0=null);
 host.addEventListener('pointerup',e=>{if(!D0)return;const dx=e.clientX-D0.x,dy=e.clientY-D0.y;if(-dy>24&&-dy>Math.abs(dx)){D0.s=1;api.close()}else if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.5){D0.s=1;const i=list.findIndex(x=>x.k===first),k=list[(i+(dx<0?1:-1)+list.length)%list.length]?.k;if(open)api.expand(k);else api.swap(dx<0?1:-1)}else if(D0.t!=='mouse'){const d=D0;D0=null;ate=performance.now();ax=d.x;ay=d.y;press(d.b,d.at)}});
 host.addEventListener('click',e=>{if(D0?.s){e.preventDefault();e.stopPropagation();D0=null;return}const b=bl.find(b=>b.el.contains(e.target));if(!b||e.target.closest('[data-nav],[data-act],a,[data-dl],[data-jump],[data-theme],[data-dark]')||b.cur?.mode==='box'||b.cur?.mode==='sq')return;if(list.some(x=>x.k===b.key)){const it=list.find(x=>x.k===b.key);if(it.tap&&b.cur.mode==='mini')it.tap();else api.expand(b.key,e.detail===0)}},true);
 return api})();
