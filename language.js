/* Multilingual presentation. Edit translations.js to change translations. */
(() => {
  'use strict';
  const dictionaries = {en: window.CC_EN || {}, ja: window.CC_JA || {}, "zh-CN": window.CC_ZH || {}, es: window.CC_ES || {}, de: window.CC_DE || {}, ru: window.CC_RU || {}, tr: window.CC_TR || {}, "zh-TW": window.CC_ZH_TW || {}};
  const hasTranslation = text => Object.values(dictionaries).some(d => Object.hasOwn(d,text));
  const translate = (text, lang) => dictionaries[lang]?.[text] ?? text;
  const originals = [];
  const attributes = [];
  const roots = [document.querySelector('#deck'), document.querySelector('#menu'), document.querySelector('#controls')];
  for (const root of roots) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('#counter,#links,#web,script,style,svg')) continue;
      const value = node.nodeValue.trim();
      if (value && hasTranslation(value)) originals.push({node, value, raw:node.nodeValue});
    }
    for (const element of root.querySelectorAll('[data-title],[data-notes],[alt],[title]')) {
      for (const name of ['data-title','data-notes','alt','title']) {
        if (element.hasAttribute(name)) {
          const value=element.getAttribute(name);
          if (hasTranslation(value)) attributes.push({element,name,value});
        }
      }
    }
  }
  const control = document.createElement('div');
  control.id='languageSelector';
  control.setAttribute('role','group');
  control.innerHTML = `<select id="languageChoice" aria-label="Langue de la présentation"><option value="fr">🇫🇷 Français</option><option value="en">🇬🇧 English</option><option value="es">🇪🇸 Español</option><option value="ja">🇯🇵 日本語</option><option value="zh-CN">🇨🇳 简体中文</option><option value="zh-TW">🇭🇰 繁體中文</option><option value="ru">🇷🇺 Русский</option><option value="tr">🇹🇷 Türkçe</option><option value="de">🇩🇪 Deutsch</option></select>`;
  document.getElementById('controls').append(control);
  const style = document.createElement('style');
  style.textContent = `#languageSelector{display:flex;align-items:center;padding-left:9px;border-left:1px solid #555}#languageChoice{max-width:145px;background:#171717;color:#fff;border:1px solid #666;border-radius:4px;padding:6px;font:inherit;font-size:13px}#languageChoice:focus{outline:2px solid #ff7136}@media(max-width:1050px){#controls{max-width:98vw;flex-wrap:wrap;justify-content:center;gap:4px}}`;
  document.head.append(style);
  let language='fr';
  function updateWebLabel(){
    const button=document.getElementById('web');
    const label=translate(document.body.classList.contains('webmode')?'Présentation':'Vitrine',language);
    if(button.textContent!==label) button.textContent=label;
  }
  function setLanguage(lang){
    language=Object.hasOwn(dictionaries,lang)?lang:'fr';
    document.documentElement.lang=language;
    control.setAttribute('aria-label',language==='en'?'Presentation language':translate('Langue de la présentation',language));
    originals.forEach(({node,value,raw})=>{node.nodeValue=language==='fr'?raw:raw.replace(value,()=>translate(value,language));});
    attributes.forEach(({element,name,value})=>element.setAttribute(name,translate(value,language)));
    const slides=[...document.querySelectorAll('.slide')];
    document.querySelectorAll('#links button').forEach((button,i)=>{button.textContent=`${String(i+1).padStart(2,'0')} — ${slides[i].dataset.title}`;});
    const active=document.querySelector('.slide.active');
    if(active) document.getElementById('notePanel').textContent=active.dataset.notes;
    control.querySelector('select').value=language;
    control.querySelector('select').setAttribute('aria-label',translate('Langue de la présentation',language));
    updateWebLabel();
  }
  control.querySelector('select').addEventListener('change',event=>setLanguage(event.target.value));
  new MutationObserver(updateWebLabel).observe(document.getElementById('web'),{childList:true,characterData:true,subtree:true});
  setLanguage('fr');
})();
