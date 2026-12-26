/* The Jhapa view under the footer: real time in Nepal, from sunrise to night. */
const JSKY=(()=>{
const nepal=()=>{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kathmandu',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).formatToParts(new Date()),g=k=>+p.find(x=>x.type===k).value;return(g('hour')%24)+g('minute')/60+g('second')/3600};
const clock=h=>{h=(h+24)%24;let m=Math.floor(h*60+1e-6);const H=Math.floor(m/60);m%=60;return[`${H%12||12}:${String(m).padStart(2,'0')}`,H<12?'am':'pm']};
const num=c=>ne()?ND(c):c;
const sec=$('#jsky'),cv=$('canvas',sec),g=cv.getContext('2d');let W=0,H=0,R=1,O=0,CH=0,seedS=[],hr=new Spring(nepal()),drag=null,held=0,lastInk='';
const KEY=[[0,'#03141f','#0A3C55'],[4.6,'#062a3d','#0F5E83'],[5.8,'#1b5f86','#f0b48c'],[6.8,'#4FB3DA','#fbe3c4'],[9,'#4FB3DA','#E1F2FA'],[14.5,'#3aa3d0','#d6eef9'],[16.4,'#3f9cc8','#ffe0ae'],[17.5,'#2a6f9c','#ff9d6b'],[18.4,'#123f5f','#b5668a'],[19.6,'#052536','#0F5E83'],[24,'#03141f','#0A3C55']];
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),rgb=(c,a=1)=>`rgba(${c.map(Math.round).join()},${a})`,lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const sky=h=>{let i=0;while(i<KEY.length-2&&KEY[i+1][0]<=h)i++;const a=KEY[i],b=KEY[i+1],t=clamp((h-a[0])/(b[0]-a[0]));return[lerp(hex(a[1]),hex(b[1]),t),lerp(hex(a[2]),hex(b[2]),t)]};
const day=h=>clamp((h-5)/1.6)*clamp((19-h)/1.6);
const n=(x,s)=>Math.sin(x*1.3+s)+.5*Math.sin(x*2.9+s*2.1)+.27*Math.sin(x*6.1+s*.7)+.13*Math.sin(x*13.7+s*1.9);
const ridge=(y,amp,f,s,sharp)=>{g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+3;x+=3){const u=x/360*f;let v=n(u,s);if(sharp)v=1.5-Math.abs(v)*1.25+.12*Math.abs(((u*5.300)%1)-.5);g.lineTo(x,y-v*amp)}g.lineTo(W,H);g.closePath()};
const palm=(x,y,h,t,c,k)=>{const sw=Math.sin(t*.9+k)*h*.022;g.strokeStyle=c;g.lineCap='round';g.lineWidth=Math.max(1.6,h*.022);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+sw*.2,y-h*.5,x+sw,y-h);g.stroke();for(let i=0;i<9;i++){const a=-Math.PI*(.02+i/8*.96),L=h*(.27+.04*((i*7)%3)),dr=Math.sin(t*1.7+i+k)*h*.012;const ex=x+sw+Math.cos(a)*L,ey=y-h+Math.sin(a)*L*.62+Math.abs(Math.cos(a))*L*.42+dr;g.lineWidth=h*.03;g.beginPath();g.moveTo(x+sw,y-h);g.quadraticCurveTo(x+sw+Math.cos(a)*L*.6,y-h+Math.sin(a)*L*.9,ex,ey);g.stroke()}};
const size=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;CH=r.height;H=sec.clientHeight;O=CH-H;R=Math.min(2,devicePixelRatio||1);cv.width=W*R;cv.height=CH*R;seedS=Array.from({length:Math.round(W/6*(1+O/H*.8))},(_,i)=>[((i*.618034)%1)*W,((i*.7548)%1)*(H*.55+O)-O,.5+((i*37)%10)/9,i])};
const full=0,draw=(t,dt)=>{if(!W||Math.abs(cv.clientWidth-W)>1||Math.abs(cv.clientHeight-CH)>1)size();if(!W)return;
 if(!drag&&performance.now()>held){let to=nepal(),d=to-hr.v;if(d>12)hr.v+=24;if(d<-12)hr.v-=24;hr.t=to}hr.step(dt);const h=((hr.v%24)+24)%24,[a,b]=sky(h),dl=day(h);g.setTransform(R,0,0,R,0,O*R);
 let q=g.createLinearGradient(0,-O,0,H*.72);q.addColorStop(0,rgb(a));q.addColorStop(1,rgb(b));g.fillStyle=q;g.fillRect(0,-O,W,H+O);
 const nt=1-clamp(dl*1.6);if(nt>0)for(const s of seedS){g.fillStyle=`rgba(255,255,255,${nt*(.35+.55*Math.abs(Math.sin(t*.8+s[3])))})`;g.beginPath();g.arc(s[0],s[1],s[2],0,7);g.fill()}
 const base=H*.6,arc=(f)=>[W*(.06+.88*f),base-Math.sin(Math.PI*f)*(H*(W<700?.27:.42)+(full?O*.32:0))+6];
 const sf=(h-5.6)/(18.1-5.6);if(sf>-.06&&sf<1.06){const[x,y]=arc(sf),r=Math.max(19,H*.056),lo=1-clamp(Math.sin(Math.PI*clamp(sf))*1.6);q=g.createRadialGradient(x,y,r*.4,x,y,r*6);q.addColorStop(0,rgb(lerp([255,248,225],[255,178,110],lo),.75));q.addColorStop(1,'rgba(255,220,170,0)');g.fillStyle=q;g.fillRect(0,-O,W,H+O);g.fillStyle=rgb(lerp([255,252,240],[255,206,140],lo));g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 const mf=((h-18.4+24)%24)/11.6;if(mf<1.04){const y=arc(mf)[1],x=W*(W<700?.56+.36*mf:.34+.58*mf),r=Math.max(15,H*.044);q=g.createRadialGradient(x,y,r*.5,x,y,r*5);q.addColorStop(0,'rgba(200,232,248,.4)');q.addColorStop(1,'rgba(200,232,248,0)');g.fillStyle=q;g.fillRect(0,-O,W,H+O);g.fillStyle='#eaf6fc';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='rgba(152,190,210,.5)';for(const[c,d,e]of[[-.3,-.2,.22],[.3,.25,.28],[.1,-.45,.13]]){g.beginPath();g.arc(x+c*r,y+d*r,e*r,0,7);g.fill()}}
 for(let i=0;i<3;i++){const cx=((t*(3+i)+i*W*.42)%(W+260))-130,cy=O>60&&i===0?-O*.45:H*(.2+i*.09);g.fillStyle=`rgba(255,255,255,${.1+.42*dl})`;for(let k=0;k<4;k++){g.beginPath();g.ellipse(cx+k*24-36,cy+(k%2)*5,30-(k%3)*5,9+(k%2)*4,0,0,7);g.fill()}}
 /* far snow peaks, middle hills, tea garden */
 const deep=[4,32,46],hz=lerp(b,[255,255,255],.35);
 const top=H*.52,sn=g.createLinearGradient(0,top-H*.11,0,top+H*.1);sn.addColorStop(0,rgb(lerp(lerp(deep,b,.55),hz,clamp(dl*1.1))));sn.addColorStop(1,rgb(lerp(lerp(deep,b,.4),lerp(b,[79,140,175],.45),clamp(dl))));ridge(top,H*.055,2.1,2.4,1);g.fillStyle=sn;g.fill();
 [[.6,.02,1.1,5,.36],[.655,.018,1.5,1.2,.2]].forEach(([y,m,f,s,k])=>{ridge(H*y,H*m,f,s);g.fillStyle=rgb(lerp(deep,lerp([23,134,180],b,.25),(.18+k*1.5)*(.35+.65*dl)));g.fill()});
 const gy=H*.71,gA=lerp([4,38,46],[46,140,92],dl*.86),gB=lerp([3,24,34],[10,66,66],dl*.8);q=g.createLinearGradient(0,gy-8,0,H);q.addColorStop(0,rgb(gA));q.addColorStop(1,rgb(gB));g.fillStyle=q;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+6;x+=6)g.lineTo(x,gy-Math.sin(x/W*3.1+.2)*H*.03);g.lineTo(W,H);g.fill();
 g.save();g.clip();for(let i=0;i<13;i++){const f=i/12,y=gy+Math.pow(f,1.55)*(H-gy)*1.05,am=3+f*9,lw=2+f*11;g.strokeStyle=rgb(lerp(gA,lerp(gA,[190,240,190],.35),dl*.75+.06),.5+.3*f);g.lineWidth=lw;g.lineCap='round';g.setLineDash([lw*1.5,lw*1.15]);g.lineDashOffset=i*17;g.beginPath();for(let x=-10;x<=W+10;x+=10){const Y=y-Math.sin(x/W*3.1+.2)*H*.03*(1-f)+Math.sin(x/70+i*.5)*am*.32;x<0?g.moveTo(x,Y):g.lineTo(x,Y)}g.stroke()}g.setLineDash([]);g.restore();
 /* small house, its window lights up at night */
 const hx=W*.7,hy=gy-H*.012,u=clamp(H*.05,16,26),dk=rgb(lerp(deep,[16,62,84],dl));g.fillStyle=dk;g.fillRect(hx,hy-u*.8,u*1.7,u);g.beginPath();g.moveTo(hx-u*.28,hy-u*.76);g.lineTo(hx+u*.85,hy-u*1.55);g.lineTo(hx+u*1.98,hy-u*.76);g.fill();const li=clamp(1-dl*1.5);g.fillStyle=rgb(lerp([60,120,150],[255,204,112],li));g.fillRect(hx+u*.28,hy-u*.5,u*.36,u*.36);g.fillRect(hx+u*1.02,hy-u*.5,u*.36,u*.36);if(li>0){q=g.createRadialGradient(hx+u*.85,hy-u*.3,0,hx+u*.85,hy-u*.3,u*3);q.addColorStop(0,`rgba(255,196,100,${.34*li})`);q.addColorStop(1,'rgba(255,196,100,0)');g.fillStyle=q;g.fillRect(hx-u*3,hy-u*4,u*8,u*7)}
 const pc=rgb(lerp([2,18,27],[7,50,62],dl));palm(W*.87,H*.8,H*.36,t,pc,0);palm(W*.935,H*.83,H*.29,t,pc,2);palm(W*.985,H*.82,H*.4,t,pc,4);if(W>700){palm(W*.07,H*.82,H*.33,t,pc,1);palm(W*.105,H*.84,H*.25,t,pc,3)}
 q=g.createLinearGradient(0,H*.56,0,H);q.addColorStop(0,'rgba(4,32,46,0)');q.addColorStop(.3,'rgba(4,32,46,.42)');q.addColorStop(1,'rgba(4,32,46,.66)');g.fillStyle=q;g.fillRect(0,H*.56,W,H*.44);
 if(drag&&performance.now()>held)drag=null;const[c,m]=clock(h);$('#skT').innerHTML!==(num(c)+`<span>${tr(m)}</span>`)&&($('#skT').innerHTML=num(c)+`<span>${tr(m)}</span>`);const L=(a[0]*.3+a[1]*.59+a[2]*.11)/255,I=L>.5?'#04202E':'#ffffff';if(I!==lastInk)$('#skH').style.color=lastInk=I;
 const w=drag||performance.now()<held?tr('Let go to come back to now'):tr('Slide to see day and night');if($('#skN').textContent!==w)$('#skN').textContent=w;$('#skR').value=h};
const rg=$('#skR');rg.addEventListener('input',()=>{hr.t=+rg.value;hr.v=mix(hr.v,hr.t,.6);drag=1;held=performance.now()+2600;wake()});const end=()=>{if(drag){drag=null;held=performance.now()+1500}};for(const e of['change','pointerup','pointercancel','touchend'])rg.addEventListener(e,end);
/* it only draws while it is on the screen */
let on=0,raf=0,last=0;const shown=()=>D.look.fb!=='simple'&&view!=='admin';
const loop=n=>{raf=0;if(!on||!shown())return;const gap=n-last;if(gap>=24||!last){last=n;try{draw(calm?0:n/1000,calm&&!drag?1:Math.min(.05,gap/1000))}catch(e){console.error(e);return}}if(calm&&!drag&&performance.now()>held){setTimeout(wake,15000);return}raf=requestAnimationFrame(loop)};
const wake=()=>{if(!raf)raf=requestAnimationFrame(loop)};
new IntersectionObserver(x=>{on=x[0].isIntersecting;if(on){if(!calm&&!last)hr.v=nepal()-7;wake()}}).observe(sec);
addEventListener('resize',()=>{W=0;wake()});
const paint=()=>{const sky=D.look.fb!=='simple';sec.hidden=!sky;$('#foot .fb').hidden=sky;$('#foot').classList.toggle('jf',sky);$('#skN0').textContent=`${D.look.n1} ${D.look.n2}`;$('#skM').textContent=LT('made');$('#skP').textContent=tr('in Jhapa, Nepal');$('#skL').innerHTML=navs().filter(n=>!['hero','graph','foot'].includes(n[2])).map(n=>`<button data-nav="${n[2]}">${esc(tr(n[0]))}</button>`).join('');W=0;lastInk='';$('#skT').innerHTML='';wake()};
return{paint}})();
window.skyPaint=()=>JSKY.paint();JSKY.paint();
