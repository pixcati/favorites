(()=>{const cache=new Map();const idx=s=>{let v=cache.get(s);if(v===undefined){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}v=(h>>>0)%16;cache.set(s,v)}return v};
const paint=el=>{if(el.dataset.la)return;const t=(el.textContent||'').trim();if(!t)return;const tile=el.closest('.site-icon-tile');if(!tile)return;const key=(el.closest('a')?.getAttribute('aria-label')||el.closest('a')?.textContent||t).trim().slice(0,40);el.dataset.la=1;const cls='la-'+idx(key);
const apply=()=>{tile.classList.add(cls);el.classList.add('la-letter');el.classList.remove('text-muted');el.style.opacity=1};
const unapply=()=>{tile.classList.remove(cls);el.classList.remove('la-letter')};
const img=tile.querySelector('img');
if(!img){apply();return}
const check=()=>{if(img.naturalWidth===1&&img.naturalHeight===1){img.style.display='none';apply()}else unapply()};
if(img.complete&&img.src){if(img.naturalWidth>0)check();else if(!/svg/i.test(img.src))apply()}
img.addEventListener('load',check);img.addEventListener('error',apply)};
const scan=root=>{root.querySelectorAll?.('span.font-semibold.text-muted').forEach(el=>{if(el.textContent.trim().length===1)paint(el)})};
const start=()=>{scan(document);let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;scan(document)})}).observe(document.body,{childList:true,subtree:true})};
document.readyState==='loading'?addEventListener('DOMContentLoaded',start):start()})();
