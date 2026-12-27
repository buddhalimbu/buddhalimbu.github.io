/* The glass header on laptops and big screens. Phones and small tablets keep the black pill (island.js).
   The island stays ready here too: it opens under the header for colours, messages and the page list. */
window.HDR=(()=>{const h=$('#hd');if(!h)return{on:false,sync(){},fit(){}};
 const MIN=1024,arrow='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',api={on:false};let sig='',was='';
 const mark=()=>{const b=$('.hd-n .on',h),n=$('.hd-n',h);if(!n)return;n.classList.toggle('no',!b);if(b){n.style.setProperty('--x',b.offsetLeft+'px');n.style.setProperty('--w',b.offsetWidth+'px')}};
 const ro=new ResizeObserver(mark);
 const draw=()=>{const name=(D.look.n1+' '+D.look.n2).trim();h.innerHTML=`<button class="hd-l" data-nav="hero" aria-label="${esc(name)}, Home"><i></i><b>${esc(name)}</b></button><nav class="hd-n" aria-label="Pages"><u></u>${navs().map(n=>`<button data-nav="${n[2]}">${n[0]}</button>`).join('')}</nav><div class="hd-r"><button class="hd-o hd-p" data-ho="ring" aria-label="On this page">${rg}</button>${WB()?`<button class="hd-o" data-dark aria-label="White or black">${ic(dark()?'sun':'moon')}</button>`:`<button class="hd-o" data-ho="nav" aria-label="Colours and settings">${ic('theme')}</button>`}${D.look.lang?`<button class="hd-o hd-g" data-lang aria-label="${ne()?'English':'नेपाली'}">${ne()?'EN':'ने'}</button>`:''}<button class="hd-t" data-nav="foot"><span>Let's talk</span><em>${arrow}</em></button></div>`;ro.disconnect();ro.observe($('.hd-n',h));$$('.hd-n button',h).forEach(b=>ro.observe(b));was=''};
 api.fit=()=>{const on=D.look.hd!=='isl'&&innerWidth>=MIN;if(on!==api.on){api.on=on;document.documentElement.classList.toggle('hdr',on);ISL.reset()}h.hidden=!on||view==='admin'};
 /* runs with every frame of the page, so it only touches what changed */
 api.sync=p=>{api.fit();if(h.hidden)return;const s=[D.look.n1,D.look.n2,navs().map(n=>n[2]),D.look.lang,ne(),WB(),dark()].join('|');if(s!==sig){sig=s;draw()}
  const cur=view==='post'?(slug.startsWith('app:')?'apps':'blog'):sec[2],bar=view!=='home'||scrollY>40,k=cur+bar+view;if(k!==was){was=k;h.classList.toggle('bar',bar);h.classList.toggle('post',view==='post');$$('.hd-n button',h).forEach(b=>{const on=b.dataset.nav===cur;b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});mark()}
  if(view==='post')$('.hd-p circle:last-child',h).style.strokeDashoffset=1-p};
 h.addEventListener('click',e=>{const b=e.target.closest('[data-ho]');if(!b)return;e.stopPropagation();ISL.expand(b.dataset.ho,e.detail===0)});
 return api})();
