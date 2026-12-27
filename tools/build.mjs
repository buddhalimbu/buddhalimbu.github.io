/* Makes a real page with its own search tags for each post and app. Run: node tools/build.mjs */
import fs from 'node:fs';import vm from 'node:vm';
const W={};vm.runInNewContext(fs.readFileSync('app/seed.js','utf8'),{window:W});const D=W.SITE_SEED,SITE='https://buddhalimbu.github.io/';
const e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),abs=u=>/^https?:/.test(u||'')?u:SITE+(u||'img/harbour.jpg').replace(/^\//,''),plain=s=>String(s||'').replace(/\*\*|\[|\]\([^)]*\)/g,''),safe=s=>/^[a-z0-9-]+$/i.test(s||'');
const name=`${D.look.n1} ${D.look.n2}`.trim(),app=id=>D.apps.find(a=>a.id===id),iso=d=>{const t=new Date(d+' UTC');return isNaN(t)?undefined:t.toISOString().slice(0,10)};
const head=({t,d,u,im,type='website',ld,no})=>`<title>${e(t)}</title>
<meta name="description" content="${e(d)}">
${u===SITE?`<meta name="keywords" content="${e(D.seo.k)}">\n${D.seo.g?`<meta name="google-site-verification" content="${e(D.seo.g)}">\n`:''}${D.seo.b?`<meta name="msvalidate.01" content="${e(D.seo.b)}">\n`:''}`:''}<meta name="author" content="${e(name)}">
<meta name="robots" content="${no?'noindex':'index, follow, max-image-preview:large, max-snippet:-1'}">
<meta name="theme-color" content="${D.look.clr==='themes'?e(D.look.pal[4]):'#ffffff'}">
<link rel="canonical" href="${e(u)}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${e(name)}">
<meta property="og:title" content="${e(t)}">
<meta property="og:description" content="${e(d)}">
<meta property="og:url" content="${e(u)}">
<meta property="og:image" content="${e(abs(im))}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${e(t)}">
<meta name="twitter:description" content="${e(d)}">
<meta name="twitter:image" content="${e(abs(im))}">
<script type="application/ld+json" id="ld">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>
`;
const T=fs.readFileSync('index.html','utf8'),put=(f,h,x)=>{const s=T.replace(/<!--head-->[\s\S]*?<!--\/head-->/,()=>`<!--head-->\n${h}<!--/head-->`).replace(/<!--text-->[\s\S]*?<!--\/text-->/,()=>`<!--text-->${x}<!--/text-->`);const d=f.split('/').slice(0,-1).join('/');if(d)fs.mkdirSync(d,{recursive:true});fs.writeFileSync(f,s)};
const me={'@type':'Person',name,url:SITE},urls=[['',0]];
const list=`<ul>${D.posts.map(p=>`<li><a href="/blog/${e(p.s)}/">${e(p.t)}</a></li>`).join('')}${D.apps.map(a=>`<li><a href="/apps/${e(a.id)}/">${e(a.name)}</a></li>`).join('')}</ul>`;
const home={'@context':'https://schema.org','@graph':[{...me,image:abs(D.seo.img),jobTitle:'App developer',sameAs:D.links.map(l=>l.u)},{'@type':'WebSite',name,url:SITE},...D.apps.filter(a=>a.on).map(a=>({'@type':'SoftwareApplication',name:a.name,description:a.what,url:SITE+'apps/'+a.id+'/',applicationCategory:'MobileApplication',author:{'@type':'Person',name}}))]};
const H=head({t:D.seo.t,d:D.seo.d,u:SITE,im:D.seo.img,ld:home}),X=`<h1>${e(name)}</h1><p>${e(D.look.about)}</p>${list}`;
put('404.html',head({t:D.seo.t,d:D.seo.d,u:SITE,im:D.seo.img,ld:home,no:1}),X);
put('admin/index.html',head({t:'Owner login',d:'Owner login',u:SITE+'admin/',ld:{},no:1}),'<p>Turn on JavaScript to log in.</p>');
put('blog/index.html',head({t:'All posts | '+name,d:`Every blog post by ${name}.`,u:SITE+'blog/',im:D.seo.img,ld:{'@context':'https://schema.org','@type':'Blog',name:'Blog',url:SITE+'blog/',author:me}}),list);urls.push(['blog/',0]);
for(const p of D.posts){if(!safe(p.s))continue;const u=SITE+`blog/${p.s}/`,d=(p.sd||plain(p.b.find(b=>b.k==='p')?.v)).slice(0,158),im=p.cover||p.b.find(b=>b.src?.length)?.src[0]||app(p.a)?.shot||app(p.a)?.img||D.seo.img;put(`blog/${p.s}/index.html`,head({t:(p.st||p.t)+' | '+name,d,u,im,type:'article',ld:{'@context':'https://schema.org','@type':'BlogPosting',headline:p.t,description:d,image:abs(im),datePublished:iso(p.d),author:me,mainEntityOfPage:u}}),`<h1>${e(p.t)}</h1>${p.b.filter(b=>['p','h','list','quote'].includes(b.k)).map(b=>`<p>${e(plain(b.v))}</p>`).join('')}`);urls.push([`blog/${p.s}/`,iso(p.d)])}
for(const a of D.apps){if(!safe(a.id))continue;const u=SITE+`apps/${a.id}/`,im=a.shot||a.img||D.seo.img;put(`apps/${a.id}/index.html`,head({t:a.name+' | '+name,d:a.what,u,im,ld:{'@context':'https://schema.org','@type':'SoftwareApplication',name:a.name,description:a.what,image:abs(im),operatingSystem:a.pf||'Android',applicationCategory:'MobileApplication',author:me,url:u}}),`<h1>${e(a.name)}</h1><p>${e(a.what)}</p>`);urls.push([`apps/${a.id}/`,0])}
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u,d])=>`<url><loc>${e(SITE+u)}</loc>${d?`<lastmod>${d}</lastmod>`:''}</url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);put('index.html',H,X);console.log(urls.length+' pages');
