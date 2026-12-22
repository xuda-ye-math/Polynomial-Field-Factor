(() => {
  'use strict';
  const by = id => document.getElementById(id);
  const all = (selector,root=document) => Array.from(root.querySelectorAll(selector));
  const menu = by('menu'), search = by('search'), toggle = by('toggle');
  const groups = all('nav details').reverse(), anchors = all('nav a'), pages = all('article');
  const norm = s=>s.toLowerCase().replace(/\s+/g,' ').trim();
  const index = anchors.map(link=>{
    const id=link.hash.slice(1), target=by(id);
    const name=target.closest('article').querySelector('h1').textContent;
    const text=target.querySelector('.body,.intro')?.textContent || '';
    const label=target.querySelector('.id b')?.textContent || '';
    const code=link.closest('.module')?.querySelector('.num').textContent || '';
    return {link, key:norm(id.split('::').at(-1)), title:norm([link.textContent,id,label,code].join(' ')), body:norm(name+' '+text)};
  });
  let zh = new URLSearchParams(location.search).get('lang')==='zh';
  function language(){
    document.documentElement.lang=zh?'zh-CN':'en';
    search.placeholder=zh?'搜索英文正文、标签或编号':'Search proofs and references';
    search.setAttribute('aria-label',search.placeholder);
    for (const link of all('[data-home]')) link.href=zh?'../index-zh.html':'../index.html';
  }
  function drawer(open){
    menu.classList.toggle('shown',open);
    toggle.setAttribute('aria-expanded',String(open));
  }
  function filter(){
    const term=norm(search.value), results=[];
    for (const {link,key,title,body} of index){
      const rank=term===key?1:!term||title.includes(term)?2:body.includes(term)?3:0;
      link.hidden=!rank;
      if(rank) results.push([link,rank]);
    }
    for (const d of groups){
      d.hidden=!d.querySelector('a:not([hidden])');
      d.open=term?!d.hidden:!!d.querySelector('.current');
    }
    by('hits').textContent=term?(zh?results.length+' 个结果':results.length+' matches'):'';
    if(term)menu.scrollTop=0;
    const top=results.find(([,rank])=>rank===1)?.[0] || results.find(([,rank])=>rank===2)?.[0] || results[0]?.[0];
    if(term && top){
      const best=document.createElement('a');
      best.href=top.hash;
      best.textContent='↵ '+top.textContent;
      by('hits').append(best);
    }
    return top;
  }
  function typeset(page){
    for (const node of all('.tex',page)){
      katex.render(node.textContent,node,{displayMode:node.classList.contains('display'),trust:false,strict:'ignore'});
      node.classList.remove('tex');
    }
  }
  let generation=0;
  function route(){
    const turn=++generation;
    let id=location.hash.slice(1);
    try {id=decodeURIComponent(id);} catch {id='';}
    const node=by(id);
    const page=node?.closest('article') || by('overview');
    const target=node?.closest('section') || page;
    for(const item of pages)item.hidden=item!==page;
    typeset(page);
    drawer(false);
    search.value='';
    for(const link of anchors){
      const active=link.hash.slice(1)===target.id;
      link.classList.toggle('current',active);
      if(active)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
    filter();
    const active=menu.querySelector('.current');
    if(active)menu.scrollTop=Math.max(0,active.offsetTop-190);
    document.title=(target.querySelector('h3,h1')?.innerText||'Proofs')+' · Pseudo-Proofs';
    const position=()=>{
      if(turn!==generation)return;
      if(target===page)window.scrollTo(0,0);
      else target.scrollIntoView({block:'start'});
    };
    position();
    document.fonts.ready.then(position);
  }
  by('lang').onclick=()=>{
    zh=!zh;
    const url=new URL(location.href);
    if(zh)url.searchParams.set('lang','zh');else url.searchParams.delete('lang');
    history.replaceState(null,'',url);
    language();filter();
  };
  toggle.onclick=()=>drawer(!menu.classList.contains('shown'));
  search.oninput=filter;
  search.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();filter()?.click();}};
  document.addEventListener('click',e=>{
    if(e.target.closest('a') || (!menu.contains(e.target)&&!toggle.contains(e.target)))drawer(false);
    const a=e.target.closest('a');
    if(a?.hash && a.href===location.href && !e.metaKey && !e.ctrlKey){
      e.preventDefault();route();
    }
  });
  addEventListener('keydown',e=>{
    if(e.key==='Escape'){drawer(false);search.value='';filter();search.blur();}
    if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&document.activeElement!==search){
      e.preventDefault();drawer(true);menu.scrollTop=0;search.focus();
    }
  });
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  language();addEventListener('hashchange',route);route();
})();
