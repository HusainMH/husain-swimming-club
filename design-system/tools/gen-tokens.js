const fs=require('fs');const p=process.argv[2];const t=JSON.parse(fs.readFileSync(p+'/tokens.json','utf8'));
const th=t.color.themes.map(x=>x.id);const first=th[0];
const val=(v,id)=>typeof v==='string'?(id===first?v:null):(v[id]??(id===first?null:v[first]));
const ref=v=>typeof v==='string'?v.replace(/\{([^}]+)\}/g,'var(--$1)'):v;
const out=[`/* ${t.name} — generated from tokens.json */`,':root {'];
for(const k of t.color.tokens){out.push(`  --${k.name}: ${ref(val(k.value,first))};`)}
for(const [n,f] of Object.entries(t.type.families||{}))out.push(`  --font-${n}: ${f};`);
for(const [fam,o] of Object.entries(t)){if(['name','version','meta','color','type'].includes(fam)||!o||!Array.isArray(o.tokens))continue;
 for(const k of o.tokens){const v=typeof k.value==='object'?JSON.stringify(k.value):k.value;out.push(`  --${k.name}: ${ref(v)};`)}}
out.push('}');
for(const id of th.slice(1)){const lines=[];for(const k of t.color.tokens){if(typeof k.value==='object'&&k.value[id]&&k.value[id]!==k.value[first])lines.push(`  --${k.name}: ${ref(k.value[id])};`)}
 out.push(`@media (prefers-color-scheme: ${id}) {\n  :root:not([data-theme="${first}"]) {\n${lines.map(l=>'  '+l).join('\n')}\n  }\n}`);
 out.push(`:root[data-theme="${id}"] {\n${lines.join('\n')}\n}`)}
fs.writeFileSync(p+'/tokens.css',out.join('\n')+'\n');
console.log(Object.keys(t).join(','));
