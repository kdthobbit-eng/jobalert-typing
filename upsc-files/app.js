{
const root=document.documentElement,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
root.classList.add('js');
// language: remembered on this device only
let saved=null;try{saved=localStorage.getItem('lang')}catch{}
const setLang=l=>{root.lang=l;$$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));try{localStorage.setItem('lang',l)}catch{}};
setLang(saved==='hi'?'hi':'en');
$$('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
// one page, six views: the hash names a view or something inside it
const show=()=>{
  const id=location.hash.slice(1)||'home';
  if(id==='main')return;
  const el=document.getElementById(id)||$('#home'),view=el.closest('.view')||$('#home');
  $$('.view').forEach(v=>v.classList.toggle('on',v===view));
  $$('#menu a').forEach(a=>a.dataset.v===view.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  $('#menu').classList.remove('open');$('#burger').setAttribute('aria-expanded','false');
  if(el===view)scrollTo(0,0);
  else{el.scrollIntoView();$$('.hit').forEach(x=>x.classList.remove('hit'));void el.offsetWidth;if(el.matches('article,li'))el.classList.add('hit')}
};
addEventListener('hashchange',show);show();
if(document.fonts)document.fonts.ready.then(()=>{if(location.hash&&!document.getElementById(location.hash.slice(1))?.matches('.view'))show()});
// a second tap on the same link should still move the page
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash)show()});
$('#burger').onclick=()=>{const o=$('#menu').classList.toggle('open');$('#burger').setAttribute('aria-expanded',o)};
// paper tabs
const tabs=$$('[role=tab]');
const pick=t=>tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});
tabs.forEach((t,i)=>{t.onclick=()=>pick(t);t.onkeydown=e=>{if(/Arrow(Left|Right)/.test(e.key)){const n=tabs[1-i];pick(n);n.focus()}}});
const d=$('#dlg');$('#sign').onclick=()=>d.showModal();$('#cls').onclick=()=>d.close();
}
