'use strict';
const icons = {
 ai:'<rect x="4" y="6" width="16" height="14" rx="3"/><path d="M12 3v3M2 12h2m16 0h2M9 16h6"/><circle cx="9" cy="11" r="1"/><circle cx="15" cy="11" r="1"/>',
 chat:'<path d="M21 11a8 8 0 0 1-8 8H5l1-4a8 8 0 1 1 15-4Z"/><path d="M8 10h8m-8 4h5"/>',
 compare:'<rect x="3" y="4" width="7" height="16" rx="1"/><rect x="14" y="4" width="7" height="16" rx="1"/><path d="M5 9h3m8 0h3M5 13h3m8 0h3"/>',
 tokens:'<rect x="3" y="4" width="8" height="6" rx="1"/><rect x="13" y="4" width="8" height="6" rx="1"/><rect x="3" y="14" width="5" height="6" rx="1"/><rect x="10" y="14" width="11" height="6" rx="1"/>',
 sentiment:'<circle cx="12" cy="12" r="9"/><path d="M8 10h.01M16 10h.01M8 14q4 5 8 0"/>',
 photo:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="2"/><path d="m3 17 6-5 4 4 3-3 5 5"/>',
 palette:'<path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.4-3.4 1.5 1.5 0 0 1 1.1-2.6h2a3 3 0 0 0 3-3c0-5-4-9-9-9Z"/><circle cx="7.5" cy="10" r=".8"/><circle cx="11" cy="6.8" r=".8"/><circle cx="16" cy="8" r=".8"/><circle cx="7.5" cy="15" r=".8"/>',
 pixels:'<rect x="3" y="3" width="5" height="5"/><rect x="9.5" y="3" width="5" height="5" fill="currentColor"/><rect x="16" y="3" width="5" height="5"/><rect x="3" y="9.5" width="5" height="5" fill="currentColor"/><rect x="9.5" y="9.5" width="5" height="5"/><rect x="16" y="9.5" width="5" height="5" fill="currentColor"/><rect x="3" y="16" width="5" height="5"/><rect x="9.5" y="16" width="5" height="5" fill="currentColor"/><rect x="16" y="16" width="5" height="5"/>',
 languages:'<path d="M3 5h12M9 3v2m4 0c-1 6-4 9-9 12m2-8c2 4 5 6 8 8m1 4 4-10 4 10m-7-3h6"/>',
 science:'<path d="M9 3h6m-5 0v7L4 20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1l-6-10V3M7 16h10"/>',
 students:'<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v6c4 3 8 3 12 0v-6m4-2v8"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 cards:'<rect x="5" y="7" width="16" height="13" rx="2"/><path d="M3 16V5a2 2 0 0 1 2-2h12M9 12h8m-8 4h5"/>',
 vector:'<path d="M5 18C5 5 19 19 19 6M5 18h14M5 6h14"/><rect x="3" y="16" width="4" height="4" rx="1" fill="white"/><rect x="17" y="4" width="4" height="4" rx="1" fill="white"/>',
 tools:'<path d="m14 6 4-4a6 6 0 0 1-8 8l-7 7a2 2 0 0 0 3 3l7-7a6 6 0 0 0 8-8l-4 4Z"/>',
 lantern:'<path d="M7 5h10l2 15H5L7 5Zm3 0V3h4v2M12 9c-4 4-4 7 0 8 4-1 4-4 0-8Z"/>',
 cube:'<path d="m12 3 9 5v8l-9 5-9-5V8l9-5Zm0 18V13M3 8l9 5 9-5"/>',
};
const svg = key => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[key] || icons.grid}</svg>`;
const chevron = (type) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${type==='down'?'m6 9 6 6 6-6':type==='external'?'M7 17 17 7M7 7h10v10':'m9 6 6 6-6 6'}"/></svg>`;
const nav = document.getElementById('navigation');
const preview = document.getElementById('preview');
const crumb = document.getElementById('breadcrumb');
const root = document.createElement('ul'); root.className='menu-root'; nav.append(root);
const byId = new Map();
const hover = matchMedia('(hover: hover) and (pointer: fine)');
let selected = 'accueil';
let pending;
const homeItem = {id:'accueil',title:'Accueil',page:'presentations/accueil.html'};
const instruction = 'Survolez les menus pour afficher une présentation, puis cliquez sur une application pour l’ouvrir.';
const intro = 'Retrouvez au même endroit les applications numériques destinées à l’enseignement.';
// La présentation intégrée s’affiche immédiatement, même sans fichier externe.
function fallback(item) {
  const page = document.createElement('div');
  page.className = 'page'; page.dataset.presentation = item.id;
  const heading = document.createElement(item.id === 'accueil' ? 'p' : 'h2');
  if(item.id === 'accueil') heading.className = 'intro';
  heading.textContent = item.id === 'accueil' ? intro : item.title;
  const text = document.createElement('p'); text.className = 'instruction'; text.textContent = instruction;
  page.append(heading,text); preview.replaceChildren(page);
}
async function loadPresentation(item) {
  pending?.abort();
  fallback(item);
  if(!item.page || location.protocol === 'file:') return;
  const controller = new AbortController(); pending = controller;
  try {
    const url = new URL(item.page, document.baseURI);
    if(url.origin !== location.origin) return;
    url.searchParams.set('v','20261203-3');
    const response = await fetch(url,{signal:controller.signal,cache:'no-store'});
    if(!response.ok) return;
    const doc = new DOMParser().parseFromString(await response.text(),'text/html');
    const page = doc.querySelector('.page');
    // Ignore une ancienne version ou une page d’erreur retournée par l’hébergeur.
    if(controller.signal.aborted || selected !== item.id || page?.dataset.presentation !== item.id) return;
    preview.replaceChildren(document.importNode(page,true));
  } catch { /* Conserve la présentation intégrée. */ }
}

function present(item, path, trigger) {
  if(selected===item.id) return;
  selected=item.id;
  nav.querySelectorAll('.current').forEach(el=>el.classList.remove('current'));
  if(trigger) trigger.classList.add('current');
  crumb.textContent=path.join('  /  ');
  loadPresentation(item);
}
function close(li){li.classList.remove('open');li.querySelectorAll('.open').forEach(el=>el.classList.remove('open'));li.querySelectorAll('[aria-expanded]').forEach(el=>el.setAttribute('aria-expanded','false'));}
function closeAll(){[...root.children].forEach(close);}
function open(li){
  [...li.parentElement.children].forEach(s=>{if(s!==li)close(s)});
  if(!li.querySelector(':scope > .submenu'))return;
  li.classList.add('open');li.firstElementChild.setAttribute('aria-expanded','true');
  const sub=li.querySelector(':scope > .submenu');sub.classList.remove('flip');
  if(li.parentElement!==root && sub.getBoundingClientRect().right>innerWidth-12) sub.classList.add('flip');
}
function build(items, parent, path=[]){
  for(const item of items){
    const li=document.createElement('li');li.className='menu-item';
    const branch=Array.isArray(item.children);const link=!!item.url&&!branch;
    const trigger=document.createElement(link?'a':'button');trigger.className='menu-trigger';
    if(link){trigger.href=item.url;trigger.target='_blank';trigger.rel='noopener noreferrer';}else{trigger.type='button';}
    const icon=document.createElement('span');icon.className='menu-icon';icon.innerHTML=svg(item.icon);
    const name=document.createElement('span');name.textContent=item.title;
    trigger.append(icon,name);
    if(branch||link){const c=document.createElement('span');c.className='chevron';c.innerHTML=chevron(link?'external':parent===root?'down':'right');trigger.append(c);}
    li.append(trigger);parent.append(li);
    const full=[...path,item.title];byId.set(item.id,{item,path:full,trigger});
    const show=()=>present(item,full,trigger);
    trigger.addEventListener('pointerenter',e=>{if(hover.matches&&e.pointerType!=='touch'){show();open(li);}});
    li.addEventListener('pointerleave',e=>{if(hover.matches&&e.pointerType!=='touch'&&!li.contains(document.activeElement))close(li);});
    trigger.addEventListener('focus',show);
    trigger.addEventListener('click',()=>{show();if(branch){if(li.classList.contains('open')){if(!hover.matches||!trigger.matches(':hover'))close(li);}else open(li);}else closeAll();});
    trigger.addEventListener('keydown',e=>{
      if(e.key==='ArrowDown'&&branch){e.preventDefault();open(li);li.querySelector(':scope > .submenu .menu-trigger')?.focus();}
      if(e.key==='ArrowRight'&&branch){e.preventDefault();open(li);li.querySelector(':scope > .submenu .menu-trigger')?.focus();}
      if(e.key==='Escape'){e.preventDefault();const enclosing=li.parentElement.closest('.menu-item');if(enclosing){close(enclosing);enclosing.firstElementChild.focus();}else{close(li);trigger.focus();}}
    });
    if(branch){
      trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls','menu-'+item.id);
      const sub=document.createElement('ul');sub.className='submenu';sub.id='menu-'+item.id;li.append(sub);
      if(item.children.length)build(item.children,sub,full);else{const empty=document.createElement('li');empty.className='empty-menu';empty.textContent='Aucune application pour le moment.';sub.append(empty);}
    }
  }
}
build(window.PORTAIL_MENUS,root);
document.addEventListener('pointerdown',e=>{if(!nav.contains(e.target))closeAll();});
nav.addEventListener('focusout',e=>{if(e.relatedTarget&&!nav.contains(e.relatedTarget))closeAll();});
document.getElementById('home').addEventListener('click',()=>{closeAll();present({id:'accueil',title:'Accueil',page:'presentations/accueil.html'},['Accueil']);});
// Charge aussi le fichier d’accueil s’il est disponible.
loadPresentation(homeItem);
