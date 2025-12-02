document.addEventListener('DOMContentLoaded', ()=>{
  const grid = document.querySelectorAll('.gallery-grid figure');
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lb-image');
  const lbCaption = document.getElementById('lb-caption');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  if(!grid.length || !lightbox) return;
  const items = Array.from(grid).map(fig=>{
    const img = fig.querySelector('img');
    const caption = fig.querySelector('figcaption')?.textContent || img.alt || '';
    return {src: img.src, alt: img.alt, caption};
  });
  let current = 0;
  function openAt(i){
    current = (i + items.length) % items.length;
    const it = items[current];
    lbImage.src = it.src;
    lbImage.alt = it.alt || '';
    lbCaption.textContent = it.caption || '';
    lightbox.classList.remove('hidden');
    lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }
  function close(){
    lightbox.classList.add('hidden');
    lightbox.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    lbImage.src = '';
  }
  function prev(){ openAt(current - 1); }
  function next(){ openAt(current + 1); }
  grid.forEach((fig, idx)=>{
    fig.addEventListener('click', ()=> openAt(idx));
    const img = fig.querySelector('img');
    img.style.cursor = 'zoom-in';
  });
  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', prev);
  lbNext.addEventListener('click', next);
  lightbox.addEventListener('click', (e)=>{ if(e.target === lightbox) close(); });
  document.addEventListener('keydown', (e)=>{
    if(lightbox.classList.contains('hidden')) return;
    if(e.key === 'Escape') close();
    if(e.key === 'ArrowLeft') prev();
    if(e.key === 'ArrowRight') next();
  });
});