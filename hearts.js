(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const palette = ['#ff579b','#ad87ff','#ff8aa8','#64bfff','#ff69b0'];
  function heart(i, size) {
    const h = document.createElement('span');
    h.setAttribute('aria-hidden','true');
    h.className='pixel-love';
    h.style.width=size+'px';
    h.style.color=palette[i%palette.length];
    h.innerHTML='<svg viewBox="0 0 13 12" shape-rendering="crispEdges"><path fill="#634781" d="M2 0h3v1h1v1h1V1h1V0h3v1h1v1h1v4h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V2h1V1h1Z"/><path fill="currentColor" d="M2 1h3v1h1v1h1V2h1V1h3v1h1v4h-1v1h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H3V7H2V6H1V2h1Z"/><path fill="white" d="M3 2h2v1H3v2H2V3h1Z"/></svg>';
    return h;
  }
  function floatIn(host,count){
    if(!host || host.querySelector(':scope > .heart-sky'))return;
    const sky=document.createElement('div');
    sky.className='heart-sky';
    sky.setAttribute('aria-hidden','true');
    for(let i=0;i<count;i++){
      const h=heart(i,[15,22,13,26,18,16,21][i%7]);
      const duration=13+(i*7%11);
      h.style.left=((i+.3)*100/count)+'%';
      h.style.setProperty('--period',duration+'s');
      h.style.setProperty('--phase',-duration*((.18+i*.618)%1)+'s');
      h.style.setProperty('--sway',(i%2?1:-1)*(9+i%15)+'px');
      sky.append(h);
    }
    host.prepend(sky);
  }
  const page=document.querySelector('#page');
  if(page){
    floatIn(document.body,34);
    const decorate=()=>floatIn(page.querySelector('.hero,.paper'),20);
    new MutationObserver(decorate).observe(page,{childList:true});
    decorate();
  }
  let previous=0, x=-100, y=-100, index=0;
  function trail(e){
    if(reduced.matches||!e.isPrimary)return;
    const tap=e.type==='pointerdown';
    if(!tap && (e.pointerType==='touch'||e.timeStamp-previous<36||Math.hypot(e.clientX-x,e.clientY-y)<9))return;
    previous=e.timeStamp;
    x=e.clientX; y=e.clientY;
    const root=document.querySelector('dialog[open]')||document.body;
    const h=heart(index++,tap?23:14+index%4);
    h.classList.add('heart-tail');
    h.style.left=(x+9)+'px';h.style.top=(y+13)+'px';
    root.append(h);
    const motion=h.animate([
      {transform:'translate(0,0) scale(.8)',opacity:1},
      {transform:'translate(3px,-7px) scale(1)',opacity:.95,offset:.25},
      {transform:'translate('+(index%2?10:-10)+'px,-36px) scale(.28)',opacity:0}
    ],{duration:tap?700:490,easing:'ease-out'});
    motion.onfinish=motion.oncancel=()=>h.remove();
  }
  document.addEventListener('pointermove',trail,{passive:true});
  document.addEventListener('pointerdown',trail,{passive:true});
})();
