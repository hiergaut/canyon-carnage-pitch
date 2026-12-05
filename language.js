/* Bilingual presentation. Edit translations.js to change the English wording. */
(() => {
  'use strict';
  const dictionary = window.CC_EN || {};
  const translate = (text, lang) => lang === 'en' ? (dictionary[text] ?? text) : text;
  const originals = [];
  const attributes = [];
  const roots = [document.querySelector('#deck'), document.querySelector('#menu'), document.querySelector('#controls')];
  for (const root of roots) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('#counter,#links,#web,script,style,svg')) continue;
      const value = node.nodeValue.trim();
      if (value && Object.hasOwn(dictionary, value)) originals.push({node, value, raw:node.nodeValue});
    }
    for (const element of root.querySelectorAll('[data-title],[data-notes],[alt],[title]')) {
      for (const name of ['data-title','data-notes','alt','title']) {
        if (element.hasAttribute(name)) {
          const value=element.getAttribute(name);
          if (Object.hasOwn(dictionary,value)) attributes.push({element,name,value});
        }
      }
    }
  }
  const control = document.createElement('div');
  control.id='languageSelector';
  control.setAttribute('role','group');
  control.innerHTML = `<button type="button" data-language="fr" title="Français" aria-label="Français" aria-pressed="true"><svg viewBox="0 0 30 20" aria-hidden="true"><path fill="#153d91" d="M0 0h10v20H0z"/><path fill="#fff" d="M10 0h10v20H10z"/><path fill="#e43d42" d="M20 0h10v20H20z"/></svg><span>FR</span></button><button type="button" data-language="en" title="English" aria-label="English" aria-pressed="false"><svg viewBox="0 0 60 40" aria-hidden="true"><path fill="#17376c" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0L0 40"/><path stroke="#c92339" stroke-width="3" d="M0 0l60 40M60 0L0 40"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c92339" stroke-width="7" d="M30 0v40M0 20h60"/></svg><span>EN</span></button>`;
  document.getElementById('controls').append(control);
  const style = document.createElement('style');
  style.textContent = `#languageSelector{display:flex;align-items:center;gap:4px;padding-left:9px;border-left:1px solid #555}#languageSelector button{display:inline-flex;align-items:center;gap:6px;padding:6px 8px;font-size:12px;font-weight:bold}#languageSelector svg{width:24px;height:16px;display:block;border:1px solid #ffffff30}#languageSelector button[aria-pressed=true]{border-color:var(--orange,#ff7136);background:#513120;color:#fff;box-shadow:inset 0 -2px var(--orange,#ff7136)}@media(max-width:730px){#controls{max-width:98vw;flex-wrap:wrap;justify-content:center;gap:4px}#controls button{padding:5px 7px;font-size:11px}#languageSelector{padding-left:4px}#languageSelector button{padding:4px 5px}#languageSelector svg{width:20px;height:14px}}`;
  document.head.append(style);
  let language='fr';
  function updateWebLabel(){
    const button=document.getElementById('web');
    const label=translate(document.body.classList.contains('webmode')?'Présentation':'Vitrine',language);
    if(button.textContent!==label) button.textContent=label;
  }
  function setLanguage(lang){
    language=lang==='en'?'en':'fr';
    document.documentElement.lang=language;
    control.setAttribute('aria-label',language==='fr'?'Langue de la présentation':'Presentation language');
    originals.forEach(({node,value,raw})=>{node.nodeValue=language==='fr'?raw:raw.replace(value,()=>translate(value,language));});
    attributes.forEach(({element,name,value})=>element.setAttribute(name,translate(value,language)));
    const slides=[...document.querySelectorAll('.slide')];
    document.querySelectorAll('#links button').forEach((button,i)=>{button.textContent=`${String(i+1).padStart(2,'0')} — ${slides[i].dataset.title}`;});
    const active=document.querySelector('.slide.active');
    if(active) document.getElementById('notePanel').textContent=active.dataset.notes;
    control.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===language)));
    updateWebLabel();
  }
  control.addEventListener('click',event=>{
    const button=event.target.closest('button[data-language]');
    if(button) setLanguage(button.dataset.language);
  });
  new MutationObserver(updateWebLabel).observe(document.getElementById('web'),{childList:true,characterData:true,subtree:true});
  setLanguage('fr');
})();
