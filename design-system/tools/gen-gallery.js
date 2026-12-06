const fs=require('fs'),path=require('path');const root=process.argv[2];const dir=path.join(root,'components');
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const css=fs.readFileSync(path.join(root,"tokens.css"),"utf8")+"\n"+fs.readFileSync(path.join(root,"components/bundle.css"),"utf8");
const inner="<style>"+css+"</style>";
const imgs=p=>"data:image/"+path.extname(p).slice(1).replace("svg","svg+xml")+";base64,"+fs.readFileSync(path.join(root,p)).toString("base64");
const head='<link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="components/bundle.css">';
const comps=fs.readdirSync(dir).filter(d=>fs.existsSync(path.join(dir,d,'preview.html'))).sort((a,b)=>a==='Cover'?-1:b==='Cover'?1:a.localeCompare(b));
const cards=comps.map(c=>{let h=fs.readFileSync(path.join(dir,c,'preview.html'),'utf8');
 const m=h.match(/@dsCard\s+group="([^"]*)"\s+height=(\d+)/);const grp=m?m[1]:'';const ht=m?+m[2]:200;
 h=h.replace(/^<!--.*?-->\s*/,'').replace(/\.\.\/\.\.\/(assets\/[^"') ]+)/g,(m,p)=>imgs(p));
 const rd=path.join(dir,c,'README.md');const sum=fs.existsSync(rd)?fs.readFileSync(rd,'utf8').replace(/^#.*\n/,'').trim().split(/\n\n/)[0]:'';
 return `<section class="g-card"><header><h2>${c}</h2><span>${grp}</span></header>${sum?`<p>${esc(sum)}</p>`:''}<iframe title="${c} preview" data-doc="${esc(h)}" style="height:${ht+40}px"></iframe></section>`}).join('\n');
const icons=fs.readdirSync(path.join(root,'assets/Icons')).filter(f=>f.endsWith('.svg')).map(f=>`<figure><img src="assets/Icons/${f}" alt=""><figcaption>${f.replace('.svg','')}</figcaption></figure>`).join('');
const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HuSaiN Swimming Club — design system</title><style id="ds">${css}</style>
<style>body{margin:0;padding:24px;max-width:1100px;margin-inline:auto}.g-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(460px,100%),1fr));gap:20px}
.g-card{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:16px}.g-card header{display:flex;justify-content:space-between;align-items:baseline}
.g-card h2{font-size:18px}.g-card header span{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--cyan-ink)}.g-card p{color:var(--muted);font-size:13px;margin:6px 0 10px}
iframe{width:100%;border:1px solid var(--line);border-radius:14px;background:var(--bg)}.icons{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0 32px}.icons figure{margin:0;width:72px;text-align:center;font-size:12px;color:var(--muted)}
.icons img{width:28px;height:28px;padding:10px;background:#fff;border:1px solid var(--line);border-radius:14px}.logos{display:flex;gap:16px;align-items:center;margin:12px 0 32px}</style></head><body>
<p class="eyebrow">Design system · local copy</p><h1 class="h1" style="margin:6px 0 24px">HuSaiN Swimming Club</h1>
<h2 class="h2">Logos</h2><div class="logos"><img src="assets/Logos/hsc-mark.svg" alt="Club mark"><img src="assets/Logos/hsc-lockup-on-navy.svg" alt="HuSaiN Swimming Club lockup"></div>
<h2 class="h2">Icons</h2><div class="icons">${icons}</div>
<h2 class="h2" style="margin-bottom:12px">Components</h2><div class="g-grid">${cards}</div><script>const ds=document.getElementById('ds').textContent;document.querySelectorAll('iframe[data-doc]').forEach(f=>{f.srcdoc=f.dataset.doc.replace(/<head>/i,'<head><style>'+ds+'</style>')})</script></body></html>`;
fs.writeFileSync(path.join(root,'gallery.html'),html);console.log(comps.length+' components');
