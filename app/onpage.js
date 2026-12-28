/* Edit mode on the page, for the owner. Tap a photo, app, post or link and change it in a small sheet. */
const OPG=window.OPG=(()=>{
const dl=document.createElement('dialog');dl.id='ops';dl.setAttribute('aria-label','Edit');document.body.append(dl);
let W=null,K='',N=0,old=[],before='',busy=0;
const KEYS=['look','ne','apps','posts','links','trash'],snap=()=>JSON.stringify(Object.fromEntries(KEYS.map(k=>[k,D[k]])));
const ub=()=>{const b=$('[data-opundo]');if(b)b.disabled=!old.length},push=s=>{old.push(s);if(old.length>25)old.shift();ub()};
/* writes the change, redraws the page and keeps the place where you were */
const done=(s,m)=>{push(s);refresh();say(m)},refresh=()=>{store();const y=scrollY;deck.i=-1;paint();edMode();scrollTo({top:y,behavior:'instant'})};
const undo=()=>{const s=old.pop();ub();if(!s)return;Object.assign(D,JSON.parse(s));refresh();say('Change undone')};
/* ---- buttons on the page ---- */
const bd=(o,t,i='edit')=>{const b=document.createElement('button');b.className='opb';b.dataset.op=o;b.innerHTML=ic(i)+t;return b};
const paintB=()=>{$$('.opb,.op-new').forEach(e=>e.remove());if(!edit||view!=='home')return;
 $('#hero').append(bd(!window.PEN?.on||innerWidth>979||D.look.ph==='side'||D.look.ph==='centre'?'pic:hero':D.look.ph==='photo'?'pic:hpic':'pic:phone','Photo'));if(window.PEN?.on)$$('.be article').forEach((e,i)=>D.apps[i]&&e.append(bd('app:'+D.apps[i].id,'Edit')));$$('#bx .bc,#bx .br4').forEach(e=>{const s=decodeURIComponent((e.getAttribute('href')||'').split('/')[2]||''),p=D.posts.find(p=>p.s===s);if(p)e.append(bd('post:'+p.id,'Edit'))});$('#fig')?.append(bd('pic:last','Photo'));$$('.astep').forEach((e,i)=>{const a=D.apps[i];if(a)$('.ab',e)?.append(bd('app:'+a.id,'Edit app'))});
 if(GRID())$$('#blist .bg-card').forEach(e=>{const s=decodeURIComponent(e.getAttribute('href').split('/')[2]),p=D.posts.find(p=>p.s===s);if(p)e.append(bd('post:'+p.id,'Edit'))});
 const n=document.createElement('button');n.className='op-new';n.dataset.op='newpost';n.innerHTML=ic('plus')+'New post';$('#bmore')?.after(n);if($('#land')&&!$('#land').hidden)$('#laL').append(bd('links','Edit links'));if($('#pn')&&!$('#pn').hidden)$('.ics')?.append(bd('links','Edit links'));ub()};
/* ---- sheets ---- */
const sheet=(t,h,save=1)=>{dl.innerHTML=`<div class="op-s"><header><h2>${t}</h2><button class="op-x" data-os="x" aria-label="Close">${ic('x')}</button></header>${h}<p class="op-e" role="alert"></p><div class="op-w">${save?`<button class="op-b p" data-os="save">${ic('check')}Save</button>`:''}</div></div>`;if(!dl.open)dl.showModal()};
const F=(n,k,v,a='')=>`<label class="op-f">${n}<input id="op-${k}" data-of="${k}" value="${esc(v||'')}" ${a}></label>`,B=(o,i,t,c='')=>`<button class="op-b ${c}" data-os="${o}">${ic(i)}${t}</button>`;
const up=`<label class="op-b p">${ic('upload')}New picture<input type="file" accept="image/*" data-ou></label>`,two=(...x)=>`<div class="op-2">${x.join('')}</div>`;
const draw=()=>{const y=dl.scrollTop;
 if(K==='pic')sheet('Change photo',`<div class="op-v"><img class="op-c" src="${esc(CUTS[W.v]||W.v)}" alt=""></div>${two(up,B('lib','images','My pictures'))}<p>A photo without a background looks best here.</p>`);
 else if(K==='app')sheet('Edit app',`<div class="op-v">${pict(W)?`<img class="op-m" ${mki(pict(W))} alt="">`:''}</div>${two(up,B('lib','images','My pictures'))}${pict(W)?B('adj','crop','Resize or move picture'):''}${F('App name','name',W.name,'maxlength="26"')}<label class="op-f">What it does<textarea id="op-what" data-of="what" maxlength="110">${esc(W.what||'')}</textarea></label>${F('Button link','url',W.url,'inputmode="url" autocapitalize="none" placeholder="https://"')}${W.file||W.ipa?'<p>The button downloads your file. The link is used only when there is no Android file.</p>':''}${B('fullapp','upload','App files, icon and more')}`);
 else if(K==='post')sheet('Edit post',`<div class="op-v">${cov(W)}</div>${two(up,B('lib','images','My pictures'))}${W.cover?B('adj','crop','Resize or move picture'):''}${F('Title','t',W.t)}${B('full','text','Edit all the text and pictures')}${two(B('hide','eye','Hide'),B('del','trash','Delete','r'))}`);
 else if(K==='links')sheet('Your links',D.links.map((l,i)=>`<button class="op-l" data-os="link:${i}">${ic(l.i)}${esc(l.n)}<span>${esc(l.h)}</span></button>`).join('')+B('addlink','plus','Add link'),0);
 else sheet(N<0?'New link':'Edit link',F('Name','n',W.n,'maxlength="24"')+F('Small text','h',W.h)+F('Web address','u',W.u,'inputmode="url" autocapitalize="none" autocorrect="off" placeholder="https://"')+(N<0?'':two(B('upl','up','Move up'),B('del','trash','Delete','r'))));
 dl.scrollTop=y};
const start=(k,w,n=0)=>{K=k;W=w&&JSON.parse(JSON.stringify(w));N=n;dl.scrollTop=0;draw()},close=()=>{if(busy)return;W=null;dl.close()};
const err=t=>{const e=$('.op-e',dl);e.textContent=t;e.scrollIntoView({block:'center'})};
const setPicU=u=>{if(!W)return;if(K==='pic')W.v=u;else if(K==='app')W.shot=u;else if(K==='post'){W.cover=u;delete W.cx;delete W.cy;delete W.cf}draw()};
const web=u=>{u=(u||'').trim();return u&&!/^https?:\/\//i.test(u)?'https://'+u:u};
const icon=u=>{const h=host(u);return[['t.me','telegram'],['telegram','telegram'],['youtu','youtube'],['github','github'],['facebook','facebook'],['fb.com','facebook'],['tiktok','tiktok'],['instagram','instagram'],['ko-fi','kofi']].find(x=>h.includes(x[0]))?.[1]||'globe'};
const save=()=>{const s=snap();
 if(K==='pic')D.look[N]=W.v;
 else if(K==='app'){if(!W.name.trim()||!W.what.trim())return err('Add a name and what it does.');W.url=web(W.url);if(W.url&&!okUrl(W.url))return err('Check the button link. It should look like https://example.com');if(W.on&&!W.file&&!W.ipa&&!W.url)return err('Add a button link, or upload a file first.');W.name=W.name.trim();if(W.url&&!W.go)W.go='Open';const i=D.apps.findIndex(a=>a.id===W.id);if(i<0)return close();D.apps[i]=W}
 else if(K==='post'){if(!W.t.trim())return err('Add a title first.');W.t=W.t.trim();const i=D.posts.findIndex(p=>p.id===W.id);if(i<0)return close();D.posts[i]=W}
 else{W.u=web(W.u);if(!W.n.trim())return err('Add a name.');if(!okUrl(W.u))return err('Check the web address. It should look like https://example.com');const o=N<0?null:D.links[N];if(!o||host(o.u)!==host(W.u))W.i=icon(W.u);if(N<0)D.links.push(W);else D.links[N]=W}
 close();done(s,'Saved')};
let sure=0;
const act=async(a,x)=>{const s=snap();
 if(a==='x')close();else if(a==='save')save();else if(a==='lib')pickPic(0,u=>setPicU(u[0]),K==='pic');
 else if(a==='adj'){if(K==='post'){const o=await ADJ.cover(W);if(o&&W){Object.assign(W,o);draw()}}else{const u=await ADJ.open(pict(W),'mock');if(u)setPicU(u)}}
 else if(a==='link')start('link',D.links[x],+x);else if(a==='addlink')start('link',{i:'globe',n:'',h:'',u:''},-1);
 else if(a==='upl'){if(N>0)[D.links[N-1],D.links[N]]=[D.links[N],D.links[N-1]];close();done(s,'Moved up')}
 else if(a==='hide'){const p=D.posts.find(p=>p.id===W.id);p.on=0;close();done(s,'Hidden. You can find it in Posts')}
 else if(a==='del'){if(!sure){sure=1;$('[data-os=del]',dl).lastChild.textContent='Tap again';setTimeout(()=>{sure=0;const b=$('[data-os=del]',dl);if(b)b.lastChild.textContent='Delete'},3500);return}sure=0;if(K==='post'){const i=D.posts.findIndex(p=>p.id===W.id);OWN.bin('post',D.posts.splice(i,1)[0])}else D.links.splice(N,1);close();done(s,'Deleted. Tap undo to bring it back')}
 else if(a==='full'||a==='fullapp'){const id=W.id,ch=JSON.stringify(W)!==JSON.stringify((a==='full'?D.posts:D.apps).find(o=>o.id===id));if(ch){save();if(dl.open)return}else close();a==='full'?OWN.editPost(id):OWN.editApp(id)}};
dl.addEventListener('click',e=>{const b=e.target.closest('[data-os]');if(b){const[a,x]=b.dataset.os.split(':');act(a,x)}else if(e.target===dl)close()});
dl.addEventListener('cancel',e=>{e.preventDefault();close()});
dl.addEventListener('input',e=>{const f=e.target.dataset.of;if(f&&W)W[f]=e.target.value});
dl.addEventListener('change',async e=>{if(!('ou'in e.target.dataset)||!e.target.files[0]||busy)return;busy=1;const l=e.target.closest('label'),T=W;l.firstElementChild.nextSibling.textContent='Uploading';const o=await OWN.addPics(e.target.files);busy=0;if(W!==T)return;if(o[0])setPicU(o[0]);else{draw();err('The picture did not upload. Try again.')}});
/* ---- taps on the page: this runs before the normal links ---- */
document.addEventListener('click',e=>{if(!edit||view!=='home'||e.target.closest('dialog,#edb,#isl'))return;const q=s=>e.target.closest(s);let b,k='';
 if(b=q('[data-op]'))k=b.dataset.op;else if(b=q('[data-ph]'))k='pic:'+b.dataset.ph;else if(b=q('#blist .bg-card'))k=$('.opb',b)?.dataset.op;else if(b=q('#bx a,.be article'))k=$('.opb',b)?.dataset.op;else if(b=q('#laL a'))k='link:'+[...$('#laL').querySelectorAll('a')].indexOf(b);else if(b=q('#pn [data-li]'))k='link:'+b.dataset.li;else if(b=q('#pn [data-ai]'))k='app:'+b.dataset.ai;else if(b=q('#keys a'))k='links';else if((b=q('.astep a')))k=$('.opb',b.closest('.astep'))?.dataset.op;
 if(!k)return;e.preventDefault();e.stopPropagation();const[a,x]=k.split(':');
 if(a==='pic')start('pic',{v:D.look[x]},x);else if(a==='app')start('app',app(x));else if(a==='post')start('post',D.posts.find(p=>p.id===x));else if(a==='links')start('links');else if(a==='link')start('link',D.links[x],+x);else if(a==='newpost')OWN.newPost()},true);
document.addEventListener('click',e=>{if(e.target.closest('[data-opundo]'))undo()});
document.addEventListener('focusin',e=>{if(edit&&e.target.dataset?.ed)before=snap()});
document.addEventListener('focusout',e=>{if(edit&&e.target.dataset?.ed&&before&&before!==snap()){push(before);before=''}});
return{paint:paintB,clear:()=>{old=[];ub()}}})();
