import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import katex from 'katex';
import {marked} from 'marked';
import {home} from './home.mjs';
import {reader} from './reader.mjs';

process.chdir(path.dirname(import.meta.dirname));
const read = file => fs.readFileSync(file, 'utf8');
const save = (file, text) => fs.writeFileSync(file, text);
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const github = 'https://github.com/xuda-ye-math/Polynomial-Field-Factor';
const web = 'https://xuda-ye-math.github.io/Polynomial-Field-Factor/';
const title = 'Deterministic Polynomial Factorization over Finite Fields';
const theorem = '28_factorization/3_main::thm::factorization';
const intro = read('Pseudo-Proofs/README.md');

// Bundle only the fonts used by the local KaTeX distribution.
const dist = 'site/node_modules/katex/dist/';
const license = read(dist+'../LICENSE');
const stylesheet = read(dist+'katex.min.css').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^}]*/g, (_,file) =>
  'src:url(data:font/woff2;base64,'+fs.readFileSync(dist+file).toString('base64')+') format("woff2")');
assert(!/url\((?!data:)/.test(stylesheet));
const notice = '/* KaTeX '+katex.version+'\n'+license+'*/\n';
save('assets/math.css',notice+stylesheet);
save('assets/katex.min.js',notice+read(dist+'katex.min.js'));

// Render the landing pages statically. In the reader, validate every formula at
// build time and typeset one module at a time to keep initial layout inexpensive.
const formula = /\$\$([\s\S]*?)\$\$|\$([^$\n]*?)\$/g;
const math = (tex,displayMode) => katex.renderToString(tex.trim(),{displayMode,throwOnError:true,strict:'ignore',trust:false});
const tex = s => s.replace(formula,(_,d,i)=>math(d??i,d!==undefined));
const validated = new Set();
function narrow(src){
  if(src.startsWith(String.raw`\widetilde O_{\omega,\epsilon}\!\Bigl(`)&&src.includes('d^4+r^')&&src.includes('(de)')){
    return String.raw`\begin{aligned}`+src.replace(String.raw`\Bigl(`,String.raw`\Bigl(&`)
      .replace('eM+',String.raw`eM\\&{}+`).replace(String.raw`\Bigr)`,String.raw`\Bigr)\end{aligned}`);
  }
  if(src.startsWith('M=')&&src.includes('distinct monic irreducible factors of')){
    return String.raw`\begin{gathered}M=\lceil\log_2 p\rceil,\quad d=\max(2,\deg g),\\
      r=\max(2,\#\{\text{distinct monic}\\[-2pt]\text{irreducible factors of }g\}).\end{gathered}`;
  }
}
function markdown(s){
  const tokens = [];
  const masked = s.trim().replace(formula,(full,d,i)=>{
    const src=(d??i).trim();
    if (!validated.has(full)) { math(src,d!==undefined); validated.add(full); }
    const tag = d===undefined?'inline':'display';
    const compact=d!==undefined && narrow(src);
    if(compact)math(compact,true);
    const html=compact ? `<span class="tex display wide">${esc(src)}</span><span class="tex display compact">${esc(compact)}</span>`
      : `<span class="tex ${tag}">${esc(src)}</span>`;
    return 'EQUATION'+(tokens.push(html)-1)+'END';
  });
  assert(!masked.includes('$'),'Unbalanced math in '+masked.slice(0,100));
  return marked.parse(masked).replace(/EQUATION(\d+)END/g,(_,n)=>tokens[n])
    .replace(/href="(?:[\w./-]+\.md)?#([\w/:.-]+)"/g,'href="#$1"')
    .replace(/href="([\w/-]+)\.md"/g,'href="#$1"')
    .replace(/<table>/g,'<div class="table-wrap"><table>').replace(/<\/table>/g,'</table></div>');
}

// The TeX sources carry PP markers. Use the typeset numbers and page labels,
// falling back to the section heading for unnumbered definitions.
const aux = read('Paper/main.aux');
const pages = aux.match(/\\@abspage@last\{(\d+)\}/)[1];
const labels = new Map([...aux.matchAll(/^\\newlabel\{([^}]+)\}\{\{([\d.{}]+?)\}\{(\d+)\}/gm)]
  .map(([,key,num,page])=>[key,{num:num.replace(/[{}]/g,''),page}]));
const sections = [];
const paper = new Map();
for(const file of fs.readdirSync('Paper/sections').filter(x=>x.endsWith('.tex')).sort()){
  const src=read('Paper/sections/'+file);
  const [,heading,tag]=src.match(/\\section\{([^}]+)\}\\label\{([^}]+)\}/);
  const sec=labels.get(tag);
  assert(sec,tag);
  const links=[...src.matchAll(/^% PP [^#\n]+#([^\s]+)\s*\n([^\n]*)/gm)];
  sections.push({...sec,heading,first:links[0][1]});
  for(const [,id,line] of links){
    const key=line.match(/\\label\{([^}]+)\}/)?.[1];
    if(key) assert(labels.has(key),key);
    paper.set(id,{sec:sec.num,...(labels.get(key)||{page:sec.page})});
  }
}
const modules=[], index=new Map();
const names=[...intro.split('## Reading Order')[1].matchAll(/\]\(([\w/]+)\.md\)/g)].map(m=>m[1]);
const files=fs.readdirSync('Pseudo-Proofs',{recursive:true}).filter(v=>v.endsWith('.md')&&v!=='README.md');
assert.deepEqual(names.map(n=>n+'.md').sort(),files.sort());
const anchors=/^<a id="([\w/]+::(\w+)::\w+)"><\/a>.*$/gm;
const unique = arr=>[...new Set(arr)];
const refs = text=>unique([...text.matchAll(/\]\((?:[\w./-]+\.md)?#([\w/]+::\w+::\w+)\)/g)].map(m=>m[1]));
for(const name of names){
  const raw=read('Pseudo-Proofs/'+name+'.md');
  const [,meta,heading,body]=raw.match(/^---\n([\s\S]*?)\n---\s*# (.+)\n([\s\S]+)$/);
  const imports=[...meta.matchAll(/^\s*- (.+)\.md$/gm)].map(m=>path.posix.join(path.posix.dirname(name),m[1]));
  const code=name==='references'?'R':name.split('/').map(k=>parseInt(k)).join('.');
  const chapter=parseInt(code)||0;
  const found=[...body.matchAll(anchors)];
  const pre=body.slice(0,found[0].index);
  const entries=found.map((m,n)=>{
    const [,id,type]=m;
    assert(!index.has(id)&&id.startsWith(name+'::'),id);
    const text=body.slice(m.index+m[0].length,found[n+1]?.index??body.length).trim().replace(/\n---\s*$/,'').trim();
    const label=text.match(/^\*\*(\w+) \((.+?)\)\.\*\*/);
    assert(label||type==='ref',id);
    const info=paper.get(id);
    assert(info||type==='ref','Missing PDF mapping '+id);
    const e={id,name,code,type,info,heading:label?.[2]||id.split('::').at(-1).replaceAll('_',' '),
      kind:label?.[1]||'Reference', deps:refs(m[0]+'\n'+text), incoming:[], raw:text.slice(label?.[0].length||0)};
    for(const target of e.deps){
      assert(index.has(target),'Missing or forward reference '+id+' → '+target);
      index.get(target).incoming.push(id);
    }
    index.set(id,e);
    return e;
  });
  const deps=unique(refs(body).map(k=>k.split('::')[0]).filter(k=>k!==name));
  assert.deepEqual(deps.filter(k=>k!=='references').sort(),imports.filter(k=>k!=='references').sort(),name);
  modules.push({name,heading,code,chapter,pre,entries,deps,incoming:[]});
}
const byName=new Map(modules.map(m=>[m.name,m]));
for(const m of modules)for(const id of m.deps)byName.get(id).incoming.push(m.name);
for(const id of paper.keys())assert(index.has(id),id);
assert(index.has(theorem));
const ctx={title,github,web,esc,tex,markdown,sections,pages,intro,modules,index,byName,theorem};
const proof=reader(ctx).replace(/[ \t]+$/gm,"");
const ids=[...proof.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
const allIds=new Set(ids);
assert.equal(ids.length,allIds.size);
for(const m of proof.matchAll(/href="#([^"]+)"/g))assert(allIds.has(m[1]),m[1]);
for(const zh of [false,true]){
  const result=home(ctx,zh);
  for(const m of result.matchAll(/dependencies\.html(?:\?lang=zh)?#([^"]+)"/g))assert(allIds.has(m[1]),m[1]);
  save(zh?'index-zh.html':'index.html',result);
}
save('Pseudo-Proofs/dependencies.html',proof);
console.log(`${modules.length} modules, ${index.size} entries, ${[...index.values()].reduce((s,e)=>s+e.deps.length,0)} direct references, ${validated.size} unique formulas. All internal proof links resolved.`);
